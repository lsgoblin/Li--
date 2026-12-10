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

import java.math.BigDecimal;
import java.time.Duration;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** 真实 Broker 上的端到端测试：客户端发任务 → 服务端计算 → 客户端收结果。 */
class EndToEndTest {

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
    @DisplayName("客户端发送任务，服务端计算并回传结果")
    void completesRoundTrip() throws Exception {
        try (CalcServer server = new CalcServer("test-server", broker.url(), 1)) {
            server.start();
            try (CalcClient client = new CalcClient(broker.url())) {
                client.connect();

                List<CalculationTask> tasks =
                        TaskParser.parseAll("12+3,7-10,6*7,10/4,1/0");
                List<CalculationResult> results =
                        client.sendAndWait(tasks, Duration.ofSeconds(10));

                assertEquals(tasks.size(), results.size());
                assertEquals("12 + 3", results.get(0).expression());
                assertEquals(0, results.get(0).value().compareTo(new BigDecimal("15")));
                assertEquals(0, results.get(1).value().compareTo(new BigDecimal("-3")));
                assertEquals(0, results.get(2).value().compareTo(new BigDecimal("42")));
                assertEquals(0, results.get(3).value().compareTo(new BigDecimal("2.5")));

                CalculationResult divideByZero = results.get(4);
                assertFalse(divideByZero.isOk());
                assertTrue(divideByZero.errorMessage().contains("除数不能为 0"));

                for (CalculationResult result : results) {
                    assertEquals("test-server", result.serverId());
                }
                assertEquals(5, server.processedCount());
            }
        }
    }

    @Test
    @DisplayName("只发送不等待：消息仍会被服务端处理")
    void sendsWithoutWaiting() throws Exception {
        try (CalcServer server = new CalcServer("fire-and-forget", broker.url(), 1)) {
            server.start();
            try (CalcClient client = new CalcClient(broker.url())) {
                client.connect();
                client.sendOnly(TaskParser.parseAll("1+1,2*2,9/3"));
            }
            // 异步消费需要一点时间，轮询等待最多 10 秒
            long deadline = System.currentTimeMillis() + 10_000;
            while (server.processedCount() < 3 && System.currentTimeMillis() < deadline) {
                Thread.sleep(50);
            }
            assertEquals(3, server.processedCount());
        }
    }
}
