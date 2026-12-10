package com.example.jmscalc.cli;

import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.model.Operator;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TaskParserTest {

    @Test
    @DisplayName("解析 12+3 这类表达式")
    void parsesExpression() {
        CalculationTask task = TaskParser.parse("12+3");
        assertEquals(Operator.ADD, task.operator());
        assertEquals("12 + 3", task.expression());
        assertNotEquals("", task.id());

        CalculationTask spaced = TaskParser.parse(" 7 - 10 ");
        assertEquals(Operator.SUBTRACT, spaced.operator());
        assertEquals("7 - 10", spaced.expression());
    }

    @Test
    @DisplayName("支持空格、小数和负数")
    void parsesSpacesDecimalsAndNegatives() {
        assertEquals("2.5 * 4", TaskParser.parse("2.5*4").expression());
        assertEquals("-2 - -3", TaskParser.parse("-2--3").expression());
        assertEquals("10 / 4", TaskParser.parse(" 10 / 4 ").expression());
    }

    @Test
    @DisplayName("非法表达式给出可读的错误信息")
    void rejectsInvalidExpression() {
        IllegalArgumentException error = assertThrows(IllegalArgumentException.class,
                () -> TaskParser.parse("12^3"));
        assertTrue(error.getMessage().contains("无法解析任务"));
    }

    @Test
    @DisplayName("逗号分隔的批量任务")
    void parsesCsv() {
        List<CalculationTask> tasks = TaskParser.parseAll("12+3,7-10,6*7,10/4,1/0");
        assertEquals(5, tasks.size());
        assertEquals("1 / 0", tasks.get(4).expression());
    }

    @Test
    @DisplayName("随机任务数量正确，且不会生成除以 0")
    void generatesRandomTasks() {
        List<CalculationTask> tasks = TaskParser.random(50);
        assertEquals(50, tasks.size());
        for (CalculationTask task : tasks) {
            if (task.operator() == Operator.DIVIDE) {
                assertNotEquals(0, task.right().signum());
            }
        }
    }
}
