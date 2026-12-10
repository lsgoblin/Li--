package com.example.jmscalc.model;

import java.math.BigDecimal;
import java.math.MathContext;
import java.util.Locale;

/**
 * 四则运算。
 *
 * <p>课件 Lec-9 的练习要求客户端发送 “add, subtract, multiply, divide, etc.” 任务，
 * 这里用枚举把「运算符」变成消息里可以传输的稳定标识（{@code + - * /}）。</p>
 */
public enum Operator {

    ADD("+"),
    SUBTRACT("-"),
    MULTIPLY("*"),
    DIVIDE("/");

    private final String symbol;

    Operator(String symbol) {
        this.symbol = symbol;
    }

    public String symbol() {
        return symbol;
    }

    /**
     * 执行运算。除法保留 16 位有效数字（{@link MathContext#DECIMAL64}），
     * 避免 {@code 10/3} 因 BigDecimal 无法整除而抛异常。
     *
     * @throws ArithmeticException 除数为 0 时抛出
     */
    public BigDecimal apply(BigDecimal left, BigDecimal right) {
        return switch (this) {
            case ADD -> left.add(right);
            case SUBTRACT -> left.subtract(right);
            case MULTIPLY -> left.multiply(right);
            case DIVIDE -> {
                if (right.signum() == 0) {
                    throw new ArithmeticException("除数不能为 0");
                }
                yield left.divide(right, MathContext.DECIMAL64);
            }
        };
    }

    /**
     * 从符号（{@code +}）或枚举名（{@code ADD}）解析运算符，大小写不敏感。
     */
    public static Operator fromSymbol(String text) {
        if (text == null) {
            throw new IllegalArgumentException("运算符不能为空");
        }
        String normalized = text.trim();
        for (Operator operator : values()) {
            if (operator.symbol.equals(normalized)
                    || operator.name().equalsIgnoreCase(normalized)) {
                return operator;
            }
        }
        throw new IllegalArgumentException("不支持的运算符: " + text);
    }

    @Override
    public String toString() {
        return symbol;
    }

    /** 仅供日志/调试使用，避免 IDE 把符号当成格式串。 */
    public String describe() {
        return name().toLowerCase(Locale.ROOT) + "(" + symbol + ")";
    }
}
