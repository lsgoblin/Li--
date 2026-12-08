/**
 * 对应 Lec-1 第 31~34 页、Lec-2 第 4~5 页：字符串、方法重载、可变参数。
 * 观察：String 不可变；equals 比内容，== 比较是否引用同一对象。
 * 练习：增加 average(int... values) 方法，先明确空输入应怎样处理。
 */
public class StringsAndMethods {
    public static void main(String[] args) {
        String text = "  Java Course  ";
        String cleaned = text.trim();
        System.out.println("原文本仍保留空格：[" + text + "]");
        System.out.println("新文本：[" + cleaned + "]");
        System.out.println("长度/首字符：" + cleaned.length() + "/" + cleaned.charAt(0));
        System.out.println("截取 [0,4)：" + cleaned.substring(0, 4));
        System.out.println("包含 Course：" + cleaned.contains("Course"));
        System.out.println("Course 的位置：" + cleaned.indexOf("Course"));
        System.out.println("替换：" + cleaned.replace("Course", "Class"));
        System.out.println("正则替换数字：" + "Java17".replaceAll("\\d", "*"));
        System.out.println("大写：" + cleaned.toUpperCase(java.util.Locale.ROOT));
        String another = new String("Java"); // 特意创建不同对象，演示引用比较。
        System.out.println("== 比引用：" + ("Java" == another)); // false。
        System.out.println("equals 比内容：" + "Java".equals(another)); // true。

        StringBuilder builder = new StringBuilder("Java");
        builder.append("学习").insert(0, "开始：");
        System.out.println("可变字符串：" + builder);
        builder.delete(0, 3);
        System.out.println("删除前缀：" + builder.toString());
        System.out.println("整数重载：" + add(2, 3));
        System.out.println("小数重载：" + add(2.5, 3.5));
        System.out.println("可变参数求和：" + sum(10, 20, 30));
        System.out.println("零个参数求和：" + sum());
    }

    // 方法签名由名称与参数类型组成；仅改变返回类型不能构成重载。
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }

    static int sum(int... values) { // 可变参数在方法内部作为数组使用，必须放在最后。
        int total = 0;
        for (int value : values) {
            total += value;
        }
        return total;
    }
}
