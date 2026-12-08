/**
 * 对应 Lec-3.1 第 2~8 页：try/catch/finally、throw、throws、受检与非受检异常。
 * 观察：两种错误都被捕获；每次都会打印 finally，程序继续执行。
 * 练习：分别传入 "25"、"abc"、"101"，预测走到哪个分支。
 */
public class ExceptionBasics {
    public static void main(String[] args) {
        for (String input : new String[]{"85", "abc", "101"}) {
            try {
                System.out.println("有效成绩：" + parseScore(input));
            } catch (NumberFormatException e) { // 子类异常放在父类之前捕获。
                System.out.println("不是整数：" + input);
            } catch (IllegalArgumentException e) {
                System.out.println("范围错误：" + e.getMessage());
            } finally {
                System.out.println("本次处理结束");
            }
        }
        try {
            enroll(16);
        } catch (EnrollmentException e) {
            System.out.println("受检异常：" + e.getMessage());
        }
        System.out.println("程序仍能继续执行");
        // RuntimeException 及其子类无需强制声明；Error 通常不应作为业务错误捕获。
        // finally 通常会执行，但 JVM 被强制退出等情况例外；不要在 finally 中 return。
    }

    static int parseScore(String text) {
        int score = Integer.parseInt(text); // 非法数字文本会抛 NumberFormatException。
        if (score < 0 || score > 100) {
            throw new IllegalArgumentException("成绩必须在 0~100 之间");
        }
        return score;
    }

    static void enroll(int age) throws EnrollmentException { // throws 声明，throw 真正抛出。
        if (age < 18) {
            throw new EnrollmentException("本次活动要求年满 18 岁");
        }
    }

    static class EnrollmentException extends Exception { // 继承 Exception 的受检异常。
        private static final long serialVersionUID = 1L;
        EnrollmentException(String message) { super(message); }
    }
}
