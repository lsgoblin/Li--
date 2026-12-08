/**
 * 对应 Lec-1 第 9~16 页：变量、类型、字面量、运算符。
 * 观察：5 / 2 是 2；5 / 2.0 是 2.5；短路运算不会访问 null 的方法。
 * 练习：把 score 改为 59，预测三元表达式的结果。
 */
public class VariablesAndOperators {
    static int studentCount;        // 类字段有默认值：0。
    int score;                     // 每个对象都有自己的实例字段，默认也是 0。
    static final int PASS_SCORE = 60; // 常量命名用大写与下划线。

    public static void main(String[] args) {
        // 八种基本类型；String 属于引用类型，不是第九种基本类型。
        byte level = 1;
        short year = 2026;
        int score = 85;             // 局部变量没有可直接使用的默认值，必须先赋值。
        long population = 8_000_000_000L;
        float temperature = 26.5F;
        double pi = 3.14159;
        char grade = 'A';
        boolean passed = score >= PASS_SCORE;
        System.out.printf("level=%d, year=%d, score=%d, population=%d%n",
                level, year, score, population);
        System.out.printf("temperature=%.1f, pi=%.5f, grade=%c, passed=%b%n",
                temperature, pi, grade, passed);
        System.out.println("字段默认值：" + studentCount + ", " + new VariablesAndOperators().score);
        System.out.println("十进制/十六进制/二进制：" + 10 + ", " + 0xA + ", " + 0b1010);

        System.out.println("整数除法：" + (5 / 2));
        System.out.println("浮点除法：" + (5 / 2.0));
        System.out.println("取余：" + (5 % 2));
        System.out.println("优先级：" + (2 + 3 * 4)); // 14；需要时用括号明确意图。
        double widened = score;    // int 到 double 自动转换。
        int truncated = (int) 3.9; // 强制转换会舍弃小数，不是四舍五入。
        System.out.println("类型转换：" + widened + ", " + truncated);

        int n = 3;
        System.out.println("n++ 返回旧值：" + n++); // 输出 3，之后 n 为 4。
        System.out.println("++n 返回新值：" + ++n); // 输出 5。
        n += 2;
        System.out.println("复合赋值后：" + n);
        String name = null;
        System.out.println("短路 &&：" + (name != null && name.length() > 0));
        System.out.println("短路 ||：" + (name == null || name.isEmpty()));
        System.out.println("三元表达式：" + (passed ? "及格" : "继续练习"));
        System.out.println("取反：" + !passed);
        System.out.println("位运算 &、|、^：" + (6 & 3) + ", " + (6 | 3) + ", " + (6 ^ 3));
        System.out.println("~1：" + ~1 + "；1 << 3：" + (1 << 3));
        System.out.println("-8 >> 1：" + (-8 >> 1) + "；-8 >>> 1：" + (-8 >>> 1));
        Object text = "Java";
        System.out.println("instanceof String：" + (text instanceof String));
    }
}
