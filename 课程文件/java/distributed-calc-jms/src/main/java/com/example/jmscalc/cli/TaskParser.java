package com.example.jmscalc.cli;

import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.model.Operator;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** 把 {@code "12+3"} 这样的文本解析成 {@link CalculationTask}。 */
public final class TaskParser {

    /** 支持 {@code 12+3}、{@code 12 + 3}、{@code -2.5*4} 这类写法。 */
    private static final Pattern EXPRESSION = Pattern.compile(
            "^\\s*(-?\\d+(?:\\.\\d+)?)\\s*([+\\-*/])\\s*(-?\\d+(?:\\.\\d+)?)\\s*$");

    private TaskParser() {
    }

    public static CalculationTask parse(String text) {
        if (text == null || text.isBlank()) {
            throw new IllegalArgumentException("任务表达式不能为空");
        }
        Matcher matcher = EXPRESSION.matcher(text);
        if (!matcher.matches()) {
            throw new IllegalArgumentException("无法解析任务: \"" + text.trim()
                    + "\"，正确写法如 12+3、7-10、6*7、10/4");
        }
        BigDecimal left = new BigDecimal(matcher.group(1));
        Operator operator = Operator.fromSymbol(matcher.group(2));
        BigDecimal right = new BigDecimal(matcher.group(3));
        return CalculationTask.of(operator, left, right);
    }

    /** 逗号分隔的一批任务，例如 {@code "12+3,7-10,6*7,10/4,1/0"}。 */
    public static List<CalculationTask> parseAll(String csv) {
        List<CalculationTask> tasks = new ArrayList<>();
        for (String part : csv.split(",")) {
            if (!part.isBlank()) {
                tasks.add(parse(part));
            }
        }
        if (tasks.isEmpty()) {
            throw new IllegalArgumentException("没有解析到任何任务: " + csv);
        }
        return tasks;
    }

    /** 随机生成 count 个任务，用于压测与观察负载均衡。 */
    public static List<CalculationTask> random(int count) {
        Operator[] operators = Operator.values();
        List<CalculationTask> tasks = new ArrayList<>(count);
        ThreadLocalRandom random = ThreadLocalRandom.current();
        for (int i = 0; i < count; i++) {
            Operator operator = operators[random.nextInt(operators.length)];
            int left = random.nextInt(1, 100);
            int right = random.nextInt(1, 100);
            if (operator == Operator.DIVIDE && right == 0) {
                right = 1;
            }
            tasks.add(CalculationTask.of(operator, BigDecimal.valueOf(left), BigDecimal.valueOf(right)));
        }
        return tasks;
    }
}
