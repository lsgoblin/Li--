package com.example.jmscalc.server;

import com.example.jmscalc.messaging.JmsConfig;
import com.example.jmscalc.messaging.MessageCodec;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import org.apache.activemq.ActiveMQConnectionFactory;
import org.apache.activemq.ActiveMQPrefetchPolicy;

import javax.jms.Connection;
import javax.jms.DeliveryMode;
import javax.jms.Destination;
import javax.jms.JMSException;
import javax.jms.Message;
import javax.jms.MessageConsumer;
import javax.jms.MessageListener;
import javax.jms.MessageProducer;
import javax.jms.Queue;
import javax.jms.Session;
import javax.jms.TextMessage;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * 计算服务端：监听 {@link JmsConfig#TASK_QUEUE}，执行任务并打印结果。
 *
 * <p>对应练习要求：</p>
 * <ul>
 *   <li>与客户端连接同一个 ActiveMQ 实例；</li>
 *   <li>接收计算任务（add / subtract / multiply / divide）；</li>
 *   <li>在控制台打印结果；</li>
 *   <li>额外做了 request/reply：把结果发回客户端声明的临时队列。</li>
 * </ul>
 *
 * <p>多个服务端实例同时消费同一个队列，就是 JMS 的 competing consumers 模式：
 * 一条消息只会被其中一个消费者拿到，天然实现负载均衡与水平扩展。</p>
 */
public final class CalcServer implements AutoCloseable {

    private final String name;
    private final String brokerUrl;
    private final int consumerCount;

    private final AtomicInteger processed = new AtomicInteger();
    private final AtomicInteger failed = new AtomicInteger();
    private final List<Session> sessions = new CopyOnWriteArrayList<>();
    private final Map<Destination, MessageProducer> replyProducers = new ConcurrentHashMap<>();

    private Connection connection;
    private Session replySession;

    public CalcServer(String name, String brokerUrl, int consumerCount) {
        this.name = name;
        this.brokerUrl = brokerUrl;
        this.consumerCount = Math.max(1, consumerCount);
    }

    public void start() throws JMSException {
        ActiveMQConnectionFactory factory = new ActiveMQConnectionFactory(brokerUrl);
        // 只收发 TextMessage，关闭 Java 序列化信任包，减少反序列化攻击面
        factory.setTrustAllPackages(false);
        // 关键：默认预取 1000 条会让第一个消费者“吃掉”几乎全部任务，
        // 设成 1 才能让多台服务端比较均匀地分担负载。
        ActiveMQPrefetchPolicy prefetchPolicy = new ActiveMQPrefetchPolicy();
        prefetchPolicy.setQueuePrefetch(JmsConfig.CONSUMER_PREFETCH);
        factory.setPrefetchPolicy(prefetchPolicy);

        connection = factory.createConnection();
        connection.start();

        // 专门用于回执的 Session；按目标缓存 Producer，避免每条消息都新建
        replySession = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);

        for (int i = 1; i <= consumerCount; i++) {
            Session session = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);
            sessions.add(session);
            Queue queue = session.createQueue(JmsConfig.TASK_QUEUE);
            MessageConsumer consumer = session.createConsumer(queue);
            consumer.setMessageListener(new TaskListener());
        }
        System.out.printf("[%s] 已启动：broker=%s，队列=%s，消费者=%d%n",
                name, brokerUrl, JmsConfig.TASK_QUEUE, consumerCount);
    }

    /** 每个消费者一个 MessageListener；Session 之间互不阻塞，可并发处理。 */
    private final class TaskListener implements MessageListener {

        @Override
        public void onMessage(Message message) {
            long startedAt = System.nanoTime();
            try {
                CalculationTask task = MessageCodec.readTask(message);
                CalculationResult result;
                try {
                    BigDecimal value = task.operator().apply(task.left(), task.right());
                    result = CalculationResult.ok(task, value, name, elapsedMillis(startedAt));
                } catch (ArithmeticException e) {
                    result = CalculationResult.error(task, e.getMessage(), name, elapsedMillis(startedAt));
                    failed.incrementAndGet();
                }
                processed.incrementAndGet();
                // 练习要求：服务端把结果打印到控制台
                System.out.printf("[%s] %s = %s%n", name, task.expression(), result.displayValue());
                reply(message, result);
            } catch (Exception e) {
                // 毒消息（格式错误等）：记录后丢弃，避免阻塞整个队列
                System.err.printf("[%s] 无法处理消息：%s%n", name, e.getMessage());
            }
        }
    }

    private void reply(Message request, CalculationResult result) {
        try {
            Destination replyTo = request.getJMSReplyTo();
            if (replyTo == null) {
                return;
            }
            MessageProducer producer = replyProducers.computeIfAbsent(replyTo, destination -> {
                try {
                    MessageProducer created = replySession.createProducer(destination);
                    created.setDeliveryMode(DeliveryMode.NON_PERSISTENT);
                    return created;
                } catch (JMSException e) {
                    throw new IllegalStateException("创建回执生产者失败", e);
                }
            });
            TextMessage reply = MessageCodec.writeResult(replySession, result);
            String correlationId = request.getJMSCorrelationID();
            reply.setJMSCorrelationID(correlationId != null ? correlationId : result.taskId());
            producer.send(reply);
        } catch (Exception e) {
            System.err.printf("[%s] 回执发送失败（任务 %s）：%s%n", name, result.taskId(), e.getMessage());
        }
    }

    private static long elapsedMillis(long startedAtNanos) {
        return Math.max(0, (System.nanoTime() - startedAtNanos) / 1_000_000);
    }

    public int processedCount() {
        return processed.get();
    }

    public int failedCount() {
        return failed.get();
    }

    public String name() {
        return name;
    }

    @Override
    public void close() {
        replyProducers.values().forEach(producer -> {
            try {
                producer.close();
            } catch (JMSException ignored) {
                // 关闭阶段的异常无需处理
            }
        });
        replyProducers.clear();
        for (Session session : sessions) {
            try {
                session.close();
            } catch (JMSException ignored) {
                // ignore
            }
        }
        sessions.clear();
        try {
            if (replySession != null) {
                replySession.close();
            }
            if (connection != null) {
                connection.close();
            }
        } catch (JMSException e) {
            System.err.printf("[%s] 关闭连接失败：%s%n", name, e.getMessage());
        }
        System.out.printf("[%s] 已停止：共处理 %d 个任务，失败 %d 个%n",
                name, processed.get(), failed.get());
    }
}
