package com.example.jmscalc.model;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

/**
 * 一个计算任务：{@code left operator right}。
 *
 * <p>不可变对象。客户端负责生成全局唯一的 {@code id}，服务端回传结果时用它做关联
 * （对应 JMS 的 {@code JMSCorrelationID}）。</p>
 */
public final class CalculationTask {

    private final String id;
    private final Operator operator;
    private final BigDecimal left;
    private final BigDecimal right;
    private final Instant createdAt;

    public CalculationTask(String id, Operator operator, BigDecimal left, BigDecimal right,
                           Instant createdAt) {
        this.id = Numbers.requireText(id, "任务 id");
        this.operator = Objects.requireNonNull(operator, "运算符不能为空");
        this.left = Objects.requireNonNull(left, "左操作数不能为空");
        this.right = Objects.requireNonNull(right, "右操作数不能为空");
        this.createdAt = Objects.requireNonNull(createdAt, "创建时间不能为空");
    }

    public static CalculationTask of(Operator operator, BigDecimal left, BigDecimal right) {
        return new CalculationTask(UUID.randomUUID().toString(), operator, left, right, Instant.now());
    }

    public static CalculationTask of(Operator operator, String left, String right) {
        return of(operator, Numbers.parse(left, "左操作数"), Numbers.parse(right, "右操作数"));
    }

    public String id() {
        return id;
    }

    public Operator operator() {
        return operator;
    }

    public BigDecimal left() {
        return left;
    }

    public BigDecimal right() {
        return right;
    }

    public Instant createdAt() {
        return createdAt;
    }

    /** 人类可读的表达式，例如 {@code 12 + 3}，同时作为消息正文。 */
    public String expression() {
        return Numbers.format(left) + " " + operator.symbol() + " " + Numbers.format(right);
    }

    @Override
    public String toString() {
        return "CalculationTask[" + id + ", " + expression() + "]";
    }
}
