import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.junit.jupiter.api.Assertions.*;

/**
 * 对应 Lec-3.4 第 3~7 页：生命周期、断言、异常测试、参数化测试。
 * 使用 06_junit/run-tests.ps1 运行，本类由 JUnit 启动，不需要 main。
 * 练习：把 Counter.increment 中的加一改成加二，观察哪个测试失败及 expected/actual。
 */
class CounterTest {
    private Counter counter;

    @BeforeEach
    void setUp() {
        counter = new Counter(0); // 每个测试都获得全新的状态，测试之间不依赖顺序。
    }

    @AfterEach
    void tearDown() {
        // 本例没有外部资源；真实测试可在这里关闭文件或连接，不需要手动“释放内存”。
    }

    @Test
    void startsAtGivenValue() {
        assertEquals(5, new Counter(5).getCount());
    }

    @Test
    void incrementAddsOne() {
        // Arrange（准备）已由 setUp 完成。
        counter.increment(); // Act：执行被测行为。
        assertEquals(1, counter.getCount(), "加一后的计数"); // Assert：expected 在前，actual 在后。
        assertTrue(counter.getCount() >= 0);
    }

    @Test
    void twoIncrementsAccumulate() {
        counter.increment();
        counter.increment();
        assertEquals(2, counter.getCount());
    }

    @Test
    void rejectsNegativeInitialValue() {
        // 用 Lambda 交给 JUnit 执行，确认抛出了期望类型的异常。
        assertThrows(IllegalArgumentException.class, () -> new Counter(-1));
    }

    @ParameterizedTest
    @ValueSource(ints = {0, 1, 5}) // 同一个测试运行三次，包含零这个边界输入。
    void resetReturnsToZero(int initial) {
        Counter sample = new Counter(initial);
        sample.reset();
        assertEquals(0, sample.getCount());
    }

    @Test
    void incrementRejectsOverflowWithoutChangingCount() {
        Counter sample = new Counter(Integer.MAX_VALUE);
        assertThrows(ArithmeticException.class, sample::increment);
        assertEquals(Integer.MAX_VALUE, sample.getCount());
    }
}
