package com.example.jmscalc.integration;

import com.example.jmscalc.broker.EmbeddedBroker;
import com.example.jmscalc.cli.TaskParser;
import com.example.jmscalc.client.CalcClient;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.server.CalcServer;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** 没有服务端时，客户端应超时并给出可读的错误，而不是永远阻塞。 */
class TimeoutTest {

    @Test
    @DisplayName("服务端缺席时返回超时错误")
    void reportsTimeoutWhenNoServer() throws Exception {
        try (EmbeddedBroker broker = EmbeddedBroker.start("127.0.0.1", 0, false);
             CalcClient client = new CalcClient(broker.url())) {
            client.connect();
            List<CalculationResult> results =
                    client.sendAndWait(TaskParser.parseAll("1+1"), Duration.ofSeconds(1));

            assertEquals(1, results.size());
            assertFalse(results.get(0).isOk());
            assertTrue(results.get(0).errorMessage().contains("超时"));
        }
    }
}
