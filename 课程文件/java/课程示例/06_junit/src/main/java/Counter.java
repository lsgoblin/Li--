/**
 * 对应 Lec-3.4 第 2 页的 Counter 契约：这是被测试的业务类。
 * JUnit 测试在 src/test/java/CounterTest.java 中，本类不需要依赖 JUnit。
 */
public class Counter {
    private int count;

    public Counter(int initial) {
        if (initial < 0) {
            throw new IllegalArgumentException("初始值不能为负数");
        }
        count = initial;
    }

    public void increment() {
        count = Math.incrementExact(count); // 到达 int 上限时明确抛异常，防止溢出变负数。
    }

    public void reset() { count = 0; }
    public int getCount() { return count; }
}
