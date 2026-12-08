/**
 * 对应 Lec-1 第 18~19 页：分支、循环、break、continue、return。
 * 观察：1~5 的和是 15；continue 跳过当前轮，break 结束整个循环。
 * 练习：把求和范围改成 1~100，并在运行前算出预期结果。
 */
public class ControlFlow {
    public static void main(String[] args) {
        int score = 85;
        if (score >= 90) {
            System.out.println("优秀");
        } else if (score >= 60) {
            System.out.println("及格");
        } else {
            System.out.println("未及格");
        }

        // 传统 switch 中使用 break，避免继续执行下一个 case。
        int day = 3;
        switch (day) {
            case 1:
                System.out.println("星期一");
                break;
            case 3:
                System.out.println("星期三：学习 Java");
                break;
            default:
                System.out.println("其他日期");
        }

        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i;
        }
        System.out.println("1~5 的和：" + sum);
        int countdown = 3;
        while (countdown > 0) {
            System.out.println("倒计时：" + countdown);
            countdown--;
        }
        int attempts = 0;
        do {
            attempts++; // do-while 即使条件一开始不成立，也执行至少一次。
        } while (attempts < 0);
        System.out.println("do-while 执行次数：" + attempts);

        for (int i = 1; i <= 6; i++) {
            if (i == 2) {
                continue;
            }
            if (i == 5) {
                break;
            }
            System.out.println("本轮数字：" + i); // 依次输出 1、3、4。
        }
        System.out.println("第一个偶数：" + firstEven(new int[]{3, 7, 8, 10}));
    }

    static int firstEven(int[] values) {
        for (int value : values) {
            if (value % 2 == 0) {
                return value; // 返回值并立即结束方法。
            }
        }
        return -1; // 约定 -1 表示没有找到；调用方需要了解这个约定。
    }
}
