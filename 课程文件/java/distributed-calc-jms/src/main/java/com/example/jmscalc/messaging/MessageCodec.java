package com.example.jmscalc.messaging;

import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.model.Numbers;
import com.example.jmscalc.model.Operator;

import javax.jms.DeliveryMode;
import javax.jms.JMSException;
import javax.jms.Message;
import javax.jms.Session;
import javax.jms.TextMessage;
import java.math.BigDecimal;
import java.time.Instant;

/**
 * 任务 / 结果在 JMS 消息里的编码方式。
 *
 * <p>刻意不使用 {@code ObjectMessage}：Java 原生序列化有安全与版本兼容问题
 * （ActiveMQ 默认还会拒绝反序列化未知包）。这里用 {@link TextMessage} 承载
 * 人类可读的表达式，把结构化字段放进 JMS 属性，既安全又便于用管理台排查。</p>
 *
 * <pre>
 * 任务消息:  body = "12 + 3"
 *           properties: taskId / operator / left / right / createdAt
 * 结果消息:  body = "12 + 3 = 15" 或 "1 / 0 = 错误: 除数不能为 0"
 *           properties: taskId / status / value / error / serverId / elapsedMs / expression
 * </pre>
 */
public final class MessageCodec {

    public static final String PROP_TASK_ID = "taskId";
    public static final String PROP_OPERATOR = "operator";
    public static final String PROP_LEFT = "left";
    public static final String PROP_RIGHT = "right";
    public static final String PROP_CREATED_AT = "createdAt";

    public static final String PROP_STATUS = "status";
    public static final String PROP_VALUE = "value";
    public static final String PROP_ERROR = "error";
    public static final String PROP_SERVER_ID = "serverId";
    public static final String PROP_ELAPSED_MS = "elapsedMs";
    public static final String PROP_EXPRESSION = "expression";

    private MessageCodec() {
    }

    public static TextMessage writeTask(Session session, CalculationTask task) throws JMSException {
        TextMessage message = session.createTextMessage(task.expression());
        message.setStringProperty(PROP_TASK_ID, task.id());
        message.setStringProperty(PROP_OPERATOR, task.operator().symbol());
        message.setStringProperty(PROP_LEFT, Numbers.format(task.left()));
        message.setStringProperty(PROP_RIGHT, Numbers.format(task.right()));
        message.setLongProperty(PROP_CREATED_AT, task.createdAt().toEpochMilli());
        // 用 taskId 作为关联 ID，服务端原样回填到结果消息
        message.setJMSCorrelationID(task.id());
        return message;
    }

    public static CalculationTask readTask(Message message) throws JMSException {
        if (!(message instanceof TextMessage)) {
            throw new IllegalArgumentException("任务消息必须是 TextMessage，实际是 "
                    + message.getClass().getSimpleName());
        }
        String taskId = requireProperty(message, PROP_TASK_ID);
        Operator operator = Operator.fromSymbol(requireProperty(message, PROP_OPERATOR));
        BigDecimal left = Numbers.parse(requireProperty(message, PROP_LEFT), "left");
        BigDecimal right = Numbers.parse(requireProperty(message, PROP_RIGHT), "right");
        long createdAt = message.getLongProperty(PROP_CREATED_AT);
        Instant created = createdAt > 0 ? Instant.ofEpochMilli(createdAt) : Instant.now();
        // 正文只用于可读性，真正的数据在属性里；正文缺失也不影响处理
        return new CalculationTask(taskId, operator, left, right, created);
    }

    public static TextMessage writeResult(Session session, CalculationResult result) throws JMSException {
        String body = result.expression() + " = " + result.displayValue();
        TextMessage message = session.createTextMessage(body);
        message.setStringProperty(PROP_TASK_ID, result.taskId());
        message.setStringProperty(PROP_STATUS, result.status().name());
        message.setStringProperty(PROP_EXPRESSION, result.expression());
        message.setStringProperty(PROP_SERVER_ID, result.serverId());
        message.setLongProperty(PROP_ELAPSED_MS, result.elapsedMillis());
        if (result.isOk()) {
            message.setStringProperty(PROP_VALUE, Numbers.format(result.value()));
        } else {
            message.setStringProperty(PROP_ERROR, result.errorMessage());
        }
        message.setJMSCorrelationID(result.taskId());
        return message;
    }

    public static CalculationResult readResult(Message message) throws JMSException {
        if (!(message instanceof TextMessage)) {
            throw new IllegalArgumentException("结果消息必须是 TextMessage，实际是 "
                    + message.getClass().getSimpleName());
        }
        String taskId = requireProperty(message, PROP_TASK_ID);
        String expression = requireProperty(message, PROP_EXPRESSION);
        String serverId = message.getStringProperty(PROP_SERVER_ID);
        long elapsed = message.getLongProperty(PROP_ELAPSED_MS);

        if (CalculationResult.Status.OK.name().equals(message.getStringProperty(PROP_STATUS))) {
            BigDecimal value = Numbers.parse(requireProperty(message, PROP_VALUE), "value");
            return CalculationResult.restore(taskId, expression, CalculationResult.Status.OK,
                    value, null, serverId == null ? "unknown" : serverId, elapsed);
        }
        String error = message.getStringProperty(PROP_ERROR);
        return CalculationResult.restore(taskId, expression, CalculationResult.Status.ERROR,
                null, error, serverId == null ? "unknown" : serverId, elapsed);
    }

    /** 便于服务端构造“回执生产者”时统一使用非持久化投递。 */
    public static int nonPersistent() {
        return DeliveryMode.NON_PERSISTENT;
    }

    private static String requireProperty(Message message, String name) throws JMSException {
        String value = message.getStringProperty(name);
        if (value == null) {
            throw new IllegalArgumentException("消息缺少属性: " + name);
        }
        return value;
    }
}
