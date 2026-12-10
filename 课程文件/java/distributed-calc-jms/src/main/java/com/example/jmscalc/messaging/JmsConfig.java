package com.example.jmscalc.messaging;

/** 全项目共用的 JMS 常量。 */
public final class JmsConfig {

    private JmsConfig() {
    }

    /** 任务队列：点对点（Queue）模型，多个服务端竞争消费同一条消息。 */
    public static final String TASK_QUEUE = "CALC.TASK.QUEUE";

    /** 默认 Broker 地址；内嵌 Broker 默认监听 61616。 */
    public static final String DEFAULT_BROKER_URL = "tcp://127.0.0.1:61616";

    public static final int DEFAULT_BROKER_PORT = 61616;

    /**
     * 服务端消费者的预取数量。
     *
     * <p>ActiveMQ 队列默认预取 1000 条消息给一个消费者，若服务端有多台机器，
     * 先连上的那台会“抢走”几乎所有任务。设成 1 才能看到比较均匀的负载均衡，
     * 这也是课件里“competing consumers”模式的关键细节。</p>
     */
    public static final int CONSUMER_PREFETCH = 1;

    /** 等待结果的默认超时。 */
    public static final int DEFAULT_TIMEOUT_SECONDS = 10;
}
