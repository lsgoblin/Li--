import java.util.ArrayList;
import java.util.List;

/**
 * 对应 Lec-3.2 第 3~12 页：泛型类、泛型方法、类型边界、通配符、类型擦除。
 * 观察：Box<String> 取值无需强转；不同类型参数的 Box 在运行时拥有同一个 Class。
 * 练习：尝试把 Box<String> 的值设成 123，阅读编译器给出的错误。
 */
public class GenericsDemo {
    static class Box<T> {
        private T value;
        Box(T value) { this.value = value; }
        T get() { return value; }
        void set(T value) { this.value = value; }
    }

    static <T> T first(List<T> values) { // <T> 放在返回类型之前。
        if (values.isEmpty()) { throw new IllegalArgumentException("列表不能为空"); }
        return values.get(0);
    }

    static <T extends Number> double doubled(T value) { return value.doubleValue() * 2; }

    static double sum(List<? extends Number> source) { // extends：适合读取 Number。
        double total = 0;
        for (Number value : source) { total += value.doubleValue(); }
        return total; // 不知道具体元素类型，不能往 source 中随意添加 Integer 或 Double。
    }

    static void addScores(List<? super Integer> target) { // super：允许写入 Integer。
        target.add(80);
        target.add(90); // 读取时只能保证是 Object，不能直接假定为 Integer。
    }

    static void printAny(List<?> values) {
        for (Object value : values) { System.out.println("未知元素类型列表：" + value); }
    }

    public static void main(String[] args) {
       Box<Integer> box = new Box<>(123);
    Integer value = box.get();

    System.out.println("取出的整数：" + value);

    box.set(456);
    System.out.println("修改后的整数：" + box.get());
    }
}
