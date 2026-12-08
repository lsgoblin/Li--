import java.util.List;
import java.util.Locale;
import java.util.function.Predicate;
import java.util.stream.Stream;

/**
 * 对应 Lec-3.3 第 2~4 页：函数式接口、Lambda、方法引用、Stream 流水线。
 * 观察：终止操作前不打印“筛选”；最终得到 [CHEN, WANG]。
 * 练习：去掉 distinct()，预测结果中会出现几个 WANG。
 */
public class LambdaAndStreams {
    public static void main(String[] args) {
        Predicate<String> longName = name -> name.length() > 3;
        System.out.println("Java 的长度大于 3：" + longName.test("Java"));
        List<String> names = List.of("Li", "Wang", "Chen", "Wang");
        Stream<String> pipeline = names.stream().filter(name -> {
            System.out.println("筛选：" + name); // 仅为观察惰性执行，正式转换中尽量避免副作用。
            return name.length() > 2;
        });
        System.out.println("流水线已创建，终止操作尚未开始");
        List<String> result = pipeline
                .map(name -> name.toUpperCase(Locale.ROOT))
                .distinct()
                .sorted()
                .toList(); // 终止操作启动求值；需要 Java 16+。
        System.out.println("处理结果：" + result);
        result.forEach(System.out::println); // 方法引用。
        int total = List.of(60, 80, 100).stream().mapToInt(Integer::intValue).sum();
        System.out.println("成绩总和：" + total);
        // pipeline.count(); // 同一 Stream 已被消费，再使用会抛 IllegalStateException。
        // result.add("ZHANG"); // toList() 返回不可修改的列表。
        // 若要修改结果：new java.util.ArrayList<>(result)。流处理期间不要修改源集合。
    }
}
