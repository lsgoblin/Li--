import java.util.Locale;
import java.util.Random;

/**
 * 对应 Lec-1 第 25~30 页：包装类、装箱拆箱、格式化、Math、Character。
 * 观察：包装类比较内容使用 equals；null 拆箱会抛 NullPointerException。
 * 练习：用 parseInt("FF", 16) 把十六进制文本转换为整数。
 */
public class NumbersAndCharacters {
    public static void main(String[] args) {
        Integer boxed = 100;       // 自动装箱：int -> Integer。
        int primitive = boxed;    // 自动拆箱：Integer -> int。
        int parsed = Integer.parseInt("1010", 2);
        Integer objectNumber = Integer.valueOf("42");
        System.out.println("装箱/拆箱：" + boxed + "/" + primitive);
        System.out.println("二进制文本变整数：" + parsed);
        System.out.println("包装类转换为 double：" + objectNumber.doubleValue());
        System.out.println("包装类内容相等：" + objectNumber.equals(Integer.valueOf(42)));
        System.out.println("比较 42 与 50：" + Integer.compare(objectNumber, 50)); // 负数表示较小。
        System.out.println("数字变文本：" + String.valueOf(parsed));
        // Integer missing = null; int value = missing; // 拆箱 null 会失败。

        System.out.printf(Locale.ROOT, "格式化：整数=%d，小数=%.2f，百分比=%.1f%%%n", 42, 3.14159, 85.0);
        System.out.println("abs(-3)：" + Math.abs(-3));
        System.out.println("ceil/floor/round：" + Math.ceil(2.3) + "/" + Math.floor(2.3) + "/" + Math.round(2.6));
        System.out.println("sqrt(16)/pow(2,3)：" + Math.sqrt(16) + "/" + Math.pow(2, 3));
        System.out.println("min/max：" + Math.min(3, 8) + "/" + Math.max(3, 8));
        System.out.println("sin(PI/2)：" + Math.sin(Math.PI / 2)); // 三角函数的输入是弧度。
        Random random = new Random(42); // 固定种子方便课堂重复演示。
        System.out.println("模拟骰子 [1,6]：" + (random.nextInt(6) + 1));
        // Math.random() 也可生成 [0.0, 1.0) 的伪随机数，但这里不使用不固定的结果。
        System.out.println("J 是字母：" + Character.isLetter('J'));
        System.out.println("7 是数字：" + Character.isDigit('7'));
        System.out.println("空格是空白：" + Character.isWhitespace(' '));
        System.out.println("a 转大写：" + Character.toUpperCase('a'));
        System.out.println("转义字符：第一列\t第二列\n下一行；反斜杠：\\");
    }
}
