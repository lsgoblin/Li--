package com.example.jmscalc.integration;

import com.example.jmscalc.broker.EmbeddedBroker;
import com.example.jmscalc.cli.TaskParser;
import com.example.jmscalc.client.CalcClient;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.server.CalcServer;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * 验证 competing consumers：两个服务端消费同一个队列，任务被分摊。
 *
 * <p>服务端把 prefetch 设为 1，否则先连上的消费者会预取上千条消息，
 * 另一个服务端只能干等——这正是这个测试想固定下来的行为。</p>
 */
class LoadBalancingTest {

    private static EmbeddedBroker broker;

    @BeforeAll
    static void startBroker() throws Exception {
        broker = EmbeddedBroker.start("127.0.0.1", 0, false);
    }

    @AfterAll
    static void stopBroker() {
        if (broker != null) {
            broker.close();
        }
    }

    @Test
    @DisplayName("40 个任务被两个服务端共同处理")
    void spreadsTasksAcrossServers() throws Exception {
        try (CalcServer server1 = new CalcServer("server-1", broker.url(), 1);
             CalcServer server2 = new CalcServer("server-2", broker.url(), 1)) {
            server1.start();
            server2.start();

            try (CalcClient client = new CalcClient(broker.url())) {
                client.connect();
                List<CalculationTask> tasks = TaskParser.random(40);
                List<CalculationResult> results =
                        client.sendAndWait(tasks, Duration.ofSeconds(20));

                assertEquals(40, results.size());
                long handledBy1 = results.stream()
                        .filter(result -> "server-1".equals(result.serverId()))
                        .count();
                long handledBy2 = results.stream()
                        .filter(result -> "server-2".equals(result.serverId()))
                        .count();

                assertEquals(40, handledBy1 + handledBy2);
                assertTrue(handledBy1 > 0, "server-1 应当分到任务，实际 0 个");
                assertTrue(handledBy2 > 0, "server-2 应当分到任务，实际 0 个");
                assertEquals(40, server1.processedCount() + server2.processedCount());
            }
        }
    }
}
