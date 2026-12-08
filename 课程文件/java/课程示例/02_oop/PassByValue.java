import java.util.Arrays;

/**
 * 对应 Lec-2 第 5 页：Java 始终按值传参，引用类型也一样。
 * 观察：修改对象内容影响调用方；把形参重新指向新对象不改变调用方变量。
 * 练习：尝试写 swap(int a, int b)，解释为什么不能交换调用方的两个变量。
 */
public class PassByValue {
    public static void main(String[] args) {
        int number = 10;
        changeNumber(number);
        System.out.println("基本类型传参后：" + number); // 10。
        int[] values = {1, 2, 3};
        changeElement(values);
        System.out.println("修改元素后：" + Arrays.toString(values)); // [99, 2, 3]。
        replaceArray(values);
        System.out.println("重新赋值形参后：" + Arrays.toString(values)); // 仍为 [99, 2, 3]。
    }

    static void changeNumber(int value) { value = 99; }
    static void changeElement(int[] value) { value[0] = 99; }
    static void replaceArray(int[] value) {
        value = new int[]{7, 8, 9}; // 这里只改变了复制得到的引用值。
    }
}
