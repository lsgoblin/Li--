package com.example.jmscalc.model;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class OperatorTest {

    private static BigDecimal bd(String value) {
        return new BigDecimal(value);
    }

    @Test
    @DisplayName("四则运算结果正确")
    void appliesBasicArithmetic() {
        assertEquals(0, Operator.ADD.apply(bd("12"), bd("3")).compareTo(bd("15")));
        assertEquals(0, Operator.SUBTRACT.apply(bd("7"), bd("10")).compareTo(bd("-3")));
        assertEquals(0, Operator.MULTIPLY.apply(bd("6"), bd("7")).compareTo(bd("42")));
        assertEquals(0, Operator.DIVIDE.apply(bd("10"), bd("4")).compareTo(bd("2.5")));
    }

    @Test
    @DisplayName("除法保留 16 位有效数字，不抛 ArithmeticException")
    void dividesWithPrecision() {
        BigDecimal result = Operator.DIVIDE.apply(bd("8"), bd("3"));
        assertEquals("2.666666666666667", Numbers.format(result));
    }

    @Test
    @DisplayName("除以 0 抛出 ArithmeticException")
    void rejectsDivisionByZero() {
        ArithmeticException error = assertThrows(ArithmeticException.class,
                () -> Operator.DIVIDE.apply(bd("1"), bd("0")));
        assertEquals("除数不能为 0", error.getMessage());
    }

    @Test
    @DisplayName("符号与枚举名都能解析")
    void parsesSymbols() {
        assertEquals(Operator.ADD, Operator.fromSymbol("+"));
        assertEquals(Operator.SUBTRACT, Operator.fromSymbol("-"));
        assertEquals(Operator.MULTIPLY, Operator.fromSymbol("*"));
        assertEquals(Operator.DIVIDE, Operator.fromSymbol("/"));
        assertEquals(Operator.MULTIPLY, Operator.fromSymbol("MULTIPLY"));
        assertThrows(IllegalArgumentException.class, () -> Operator.fromSymbol("^"));
    }

    @Test
    @DisplayName("数字格式化去掉多余的 0，且不使用科学计数法")
    void formatsNumbers() {
        assertEquals("0", Numbers.format(bd("0.000")));
        assertEquals("2.5", Numbers.format(bd("2.50")));
        assertEquals("100", Numbers.format(new BigDecimal("1E+2")));
        assertEquals("-3", Numbers.format(bd("-3.0")));
    }
}
