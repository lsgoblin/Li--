package com.example.jmscalc.broker;

import org.apache.activemq.broker.BrokerService;
import org.apache.activemq.broker.TransportConnector;

/**
 * 内嵌 ActiveMQ Broker。
 *
 * <p>练习环境里不一定装了 ActiveMQ，所以项目内置一个 Broker：它和独立安装的
 * ActiveMQ 使用同一套 OpenWire 协议，客户端代码完全不用改。课堂上想换成
 * “真正独立的 ActiveMQ 进程”，把 {@code --url} 指向它即可。</p>
 */
public final class EmbeddedBroker implements AutoCloseable {

    private final BrokerService broker;
    private final String url;

    private EmbeddedBroker(BrokerService broker, String url) {
        this.broker = broker;
        this.url = url;
    }

    /**
     * 启动 Broker。
     *
     * @param host       监听地址，本机演示用 127.0.0.1
     * @param port       端口；传 0 表示随机端口（测试里用，避免端口冲突）
     * @param persistent 是否持久化消息到 activemq-data 目录
     */
    public static EmbeddedBroker start(String host, int port, boolean persistent) throws Exception {
        BrokerService broker = new BrokerService();
        broker.setBrokerName("calc-broker");
        broker.setUseJmx(false);
        broker.setPersistent(persistent);
        if (persistent) {
            broker.setDataDirectory("activemq-data");
        }
        // 演示不需要定时/延迟消息，关掉调度器减少线程
        broker.setSchedulerSupport(false);

        TransportConnector connector = broker.addConnector("tcp://" + host + ":" + port);
        broker.start();
        broker.waitUntilStarted();

        String connectUrl = connector.getConnectUri() == null
                ? "tcp://" + host + ":" + port
                : connector.getConnectUri().toString();
        return new EmbeddedBroker(broker, connectUrl);
    }

    public static EmbeddedBroker start(int port) throws Exception {
        return start("127.0.0.1", port, false);
    }

    /** 实际连接地址（端口传 0 时这里会给出系统分配的端口）。 */
    public String url() {
        return url;
    }

    @Override
    public void close() {
        try {
            broker.stop();
            broker.waitUntilStopped();
        } catch (Exception e) {
            System.err.println("关闭 Broker 时出错: " + e.getMessage());
        }
    }
}
