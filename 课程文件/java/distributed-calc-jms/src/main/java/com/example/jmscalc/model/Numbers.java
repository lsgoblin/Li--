package com.example.jmscalc.model;

import java.math.BigDecimal;
import java.util.Objects;

/** 数字的解析与展示工具。 */
public final class Numbers {

    private Numbers() {
    }

    /** 去掉无意义的尾随 0，并用普通计数法输出（避免 1E+2 这种形式）。 */
    public static String format(BigDecimal value) {
        if (value == null) {
            return "";
        }
        BigDecimal stripped = value.stripTrailingZeros();
        // stripTrailingZeros() 会把 0 变成 0E-7 之类的 scale，统一成 "0"
        if (stripped.signum() == 0) {
            return "0";
        }
        return stripped.toPlainString();
    }

    public static BigDecimal parse(String text, String field) {
        if (text == null || text.isBlank()) {
            throw new IllegalArgumentException(field + " 不能为空");
        }
        try {
            return new BigDecimal(text.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(field + " 不是合法数字: " + text, e);
        }
    }

    public static String requireText(String value, String field) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(field + " 不能为空");
        }
        return value.trim();
    }

    public static void requireNonNull(Object value, String field) {
        Objects.requireNonNull(value, field + " 不能为空");
    }
}
