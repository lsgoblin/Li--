package com.example.jmscalc.model;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Objects;

/**
 * 计算任务的结果，可能是成功值，也可能是错误（例如除以 0）。
 *
 * <p>结果里带上 {@code serverId} 和 {@code elapsedMillis}，方便观察“哪台服务器处理了哪个任务”
 * ——这正是分布式系统里最基础的观测能力。</p>
 */
public final class CalculationResult {

    public enum Status {
        OK,
        ERROR
    }

    private final String taskId;
    private final String expression;
    private final Status status;
    private final BigDecimal value;
    private final String errorMessage;
    private final String serverId;
    private final long elapsedMillis;
    private final Instant completedAt;

    private CalculationResult(String taskId, String expression, Status status, BigDecimal value,
                              String errorMessage, String serverId, long elapsedMillis,
                              Instant completedAt) {
        this.taskId = Objects.requireNonNull(taskId, "taskId");
        this.expression = Objects.requireNonNull(expression, "expression");
        this.status = Objects.requireNonNull(status, "status");
        this.value = value;
        this.errorMessage = errorMessage;
        this.serverId = Objects.requireNonNull(serverId, "serverId");
        this.elapsedMillis = elapsedMillis;
        this.completedAt = Objects.requireNonNull(completedAt, "completedAt");
    }

    public static CalculationResult ok(CalculationTask task, BigDecimal value, String serverId,
                                       long elapsedMillis) {
        return new CalculationResult(task.id(), task.expression(), Status.OK,
                Objects.requireNonNull(value, "成功结果必须有值"), null,
                serverId, elapsedMillis, Instant.now());
    }

    /** 由消息解码时使用：结果消息里只带表达式文本，不再还原原始任务对象。 */
    public static CalculationResult restore(String taskId, String expression, Status status,
                                            BigDecimal value, String errorMessage, String serverId,
                                            long elapsedMillis) {
        return new CalculationResult(taskId, expression, status, value, errorMessage, serverId,
                elapsedMillis, Instant.now());
    }

    public static CalculationResult error(CalculationTask task, String message, String serverId,
                                          long elapsedMillis) {
        String text = (message == null || message.isBlank()) ? "未知错误" : message;
        return new CalculationResult(task.id(), task.expression(), Status.ERROR, null, text,
                serverId, elapsedMillis, Instant.now());
    }

    public String taskId() {
        return taskId;
    }

    public String expression() {
        return expression;
    }

    public Status status() {
        return status;
    }

    public BigDecimal value() {
        return value;
    }

    public String errorMessage() {
        return errorMessage;
    }

    public String serverId() {
        return serverId;
    }

    public long elapsedMillis() {
        return elapsedMillis;
    }

    public Instant completedAt() {
        return completedAt;
    }

    public boolean isOk() {
        return status == Status.OK;
    }

    /** 结果的可读文本：成功时是数值，失败时是错误说明。 */
    public String displayValue() {
        return isOk() ? Numbers.format(value) : "错误: " + errorMessage;
    }

    @Override
    public String toString() {
        return "CalculationResult[" + expression + " = " + displayValue()
                + ", by=" + serverId + ", " + elapsedMillis + "ms]";
    }
}
