package com.example.jmscalc.client;

import com.example.jmscalc.messaging.JmsConfig;
import com.example.jmscalc.messaging.MessageCodec;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import org.apache.activemq.ActiveMQConnectionFactory;

import javax.jms.Connection;
import javax.jms.DeliveryMode;
import javax.jms.JMSException;
import javax.jms.Message;
import javax.jms.MessageConsumer;
import javax.jms.MessageListener;
import javax.jms.MessageProducer;
import javax.jms.Session;
import javax.jms.TemporaryQueue;
import javax.jms.TextMessage;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;

/**
 * 计算客户端：把任务发到 {@link JmsConfig#TASK_QUEUE}，可选地等待服务端回执。
 *
 * <p>回执使用 JMS 标准的 request/reply 模式：客户端创建一个临时队列
 * （{@link TemporaryQueue}）放进请求的 {@code JMSReplyTo}，服务端处理完把结果发回来，
 * 客户端用 {@code taskId} 把结果和请求对应上。临时队列在连接关闭时由 Broker 自动删除。</p>
 */
public final class CalcClient implements AutoCloseable {

    private final String brokerUrl;
    private final Map<String, CompletableFuture<CalculationResult>> pending = new ConcurrentHashMap<>();

    private Connection connection;
    private Session session;
    private MessageProducer producer;
    private TemporaryQueue replyQueue;
    private MessageConsumer replyConsumer;

    public CalcClient(String brokerUrl) {
        this.brokerUrl = brokerUrl;
    }

    public void connect() throws JMSException {
        ActiveMQConnectionFactory factory = new ActiveMQConnectionFactory(brokerUrl);
        factory.setTrustAllPackages(false);
        connection = factory.createConnection();
        connection.start();

        session = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);
        producer = session.createProducer(session.createQueue(JmsConfig.TASK_QUEUE));
        producer.setDeliveryMode(DeliveryMode.NON_PERSISTENT);

        replyQueue = session.createTemporaryQueue();
        replyConsumer = session.createConsumer(replyQueue);
        replyConsumer.setMessageListener(new ReplyListener());
    }

    /**
     * 发送任务并等待每个任务的结果；超时的任务会得到一条 ERROR 结果，不会阻塞整个批次。
     */
    public List<CalculationResult> sendAndWait(List<CalculationTask> tasks, Duration timeout)
            throws JMSException {
        Map<String, CompletableFuture<CalculationResult>> futures = new LinkedHashMap<>();
        for (CalculationTask task : tasks) {
            CompletableFuture<CalculationResult> future = new CompletableFuture<>();
            // 先登记再发送，避免结果比登记更早到达而丢失
            pending.put(task.id(), future);
            futures.put(task.id(), future);

            TextMessage message = MessageCodec.writeTask(session, task);
            message.setJMSReplyTo(replyQueue);
            message.setJMSCorrelationID(task.id());
            producer.send(message);
        }

        List<CalculationResult> results = new ArrayList<>(tasks.size());
        for (CalculationTask task : tasks) {
            results.add(await(task, futures.get(task.id()), timeout));
        }
        return results;
    }

    /** 只发送、不等待：服务端仍会打印结果，客户端不创建临时队列。 */
    public void sendOnly(List<CalculationTask> tasks) throws JMSException {
        for (CalculationTask task : tasks) {
            producer.send(MessageCodec.writeTask(session, task));
        }
    }

    private CalculationResult await(CalculationTask task,
                                    CompletableFuture<CalculationResult> future,
                                    Duration timeout) {
        try {
            return future.get(timeout.toMillis(), TimeUnit.MILLISECONDS);
        } catch (TimeoutException e) {
            pending.remove(task.id());
            return CalculationResult.error(task,
                    "等待结果超时（" + timeout.toSeconds() + "s），请检查服务端是否在运行", "client", 0);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return CalculationResult.error(task, "等待结果时被中断", "client", 0);
        } catch (ExecutionException e) {
            return CalculationResult.error(task, "处理结果时出错: " + e.getCause(), "client", 0);
        }
    }

    private final class ReplyListener implements MessageListener {
        @Override
        public void onMessage(Message message) {
            try {
                CalculationResult result = MessageCodec.readResult(message);
                CompletableFuture<CalculationResult> future = pending.remove(result.taskId());
                if (future != null) {
                    future.complete(result);
                }
            } catch (Exception e) {
                System.err.println("[client] 无法解析结果消息: " + e.getMessage());
            }
        }
    }

    @Override
    public void close() {
        try {
            if (replyConsumer != null) {
                replyConsumer.close();
            }
            if (producer != null) {
                producer.close();
            }
            if (session != null) {
                session.close();
            }
            if (connection != null) {
                connection.close();
            }
        } catch (JMSException e) {
            System.err.println("[client] 关闭连接失败: " + e.getMessage());
        }
    }
}
