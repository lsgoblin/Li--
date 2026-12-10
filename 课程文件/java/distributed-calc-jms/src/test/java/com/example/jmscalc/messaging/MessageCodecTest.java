package com.example.jmscalc.messaging;

import com.example.jmscalc.broker.EmbeddedBroker;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.model.Operator;
import org.apache.activemq.ActiveMQConnectionFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import javax.jms.Connection;
import javax.jms.JMSException;
import javax.jms.Session;
import javax.jms.TextMessage;
import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MessageCodecTest {

    private static EmbeddedBroker broker;
    private static Connection connection;
    private static Session session;

    @BeforeAll
    static void setUp() throws Exception {
        broker = EmbeddedBroker.start("127.0.0.1", 0, false);
        connection = new ActiveMQConnectionFactory(broker.url()).createConnection();
        connection.start();
        session = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);
    }

    @AfterAll
    static void tearDown() throws Exception {
        if (connection != null) {
            connection.close();
        }
        if (broker != null) {
            broker.close();
        }
    }

    @Test
    @DisplayName("任务消息可往返编解码")
    void roundTripsTask() throws JMSException {
        CalculationTask task = CalculationTask.of(Operator.DIVIDE, "10", "4");

        TextMessage message = MessageCodec.writeTask(session, task);
        assertEquals("10 / 4", message.getText());
        assertEquals(task.id(), message.getJMSCorrelationID());
        assertEquals("/", message.getStringProperty(MessageCodec.PROP_OPERATOR));

        CalculationTask decoded = MessageCodec.readTask(message);
        assertEquals(task.id(), decoded.id());
        assertEquals(Operator.DIVIDE, decoded.operator());
        assertEquals(0, decoded.left().compareTo(new BigDecimal("10")));
        assertEquals(0, decoded.right().compareTo(new BigDecimal("4")));
        assertEquals("10 / 4", decoded.expression());
    }

    @Test
    @DisplayName("成功结果可往返编解码")
    void roundTripsOkResult() throws JMSException {
        CalculationTask task = CalculationTask.of(Operator.MULTIPLY, "6", "7");
        CalculationResult result = CalculationResult.ok(task, new BigDecimal("42"), "server-9", 3);

        TextMessage message = MessageCodec.writeResult(session, result);
        assertEquals("6 * 7 = 42", message.getText());
        assertEquals(task.id(), message.getJMSCorrelationID());

        CalculationResult decoded = MessageCodec.readResult(message);
        assertEquals(task.id(), decoded.taskId());
        assertEquals("6 * 7", decoded.expression());
        assertTrue(decoded.isOk());
        assertEquals(0, decoded.value().compareTo(new BigDecimal("42")));
        assertEquals("server-9", decoded.serverId());
        assertEquals(3, decoded.elapsedMillis());
    }

    @Test
    @DisplayName("错误结果可往返编解码")
    void roundTripsErrorResult() throws JMSException {
        CalculationTask task = CalculationTask.of(Operator.DIVIDE, "1", "0");
        CalculationResult result = CalculationResult.error(task, "除数不能为 0", "server-9", 1);

        CalculationResult decoded = MessageCodec.readResult(MessageCodec.writeResult(session, result));
        assertFalse(decoded.isOk());
        assertEquals("除数不能为 0", decoded.errorMessage());
        assertEquals("错误: 除数不能为 0", decoded.displayValue());
    }

    @Test
    @DisplayName("缺少属性时拒绝解析，避免把坏消息当成正常任务")
    void rejectsMessageWithoutProperties() throws JMSException {
        TextMessage broken = session.createTextMessage("12 + 3");
        assertThrows(IllegalArgumentException.class, () -> MessageCodec.readTask(broken));
    }
}
