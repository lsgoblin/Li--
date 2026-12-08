import java.util.Arrays;
import java.util.Comparator;
import java.util.Objects;
import java.util.Random;

/**
 * 对应 Lec-2 第 12 页 Practice 1 完整实现：generate、max、sort。
 * 请与 Point.java、Circle.java 一起编译；运行入口是本文件。
 * 观察：排序后面积递增；练习：把生成数量改为 0，观察 max 如何报告空输入。
 */
public class CirclePractice {
    public static void main(String[] args) {
        Circle[] circles = generate(4, 5, new Point(0, 10), new Point(10, 0));
        System.out.println("最大圆：" + max(circles));
        sort(circles);
        System.out.println("按面积从小到大：");
        for (Circle circle : circles) {
            System.out.println(circle);
        }
    }

    public static Circle[] generate(int amount, float maxRadius, Point upperLeft, Point lowerRight) {
        Objects.requireNonNull(upperLeft, "左上角不能为空");
        Objects.requireNonNull(lowerRight, "右下角不能为空");
        if (amount < 0 || !Float.isFinite(maxRadius) || maxRadius < 0) {
            throw new IllegalArgumentException("数量与最大半径必须非负，半径必须有限");
        }
        // 兼容屏幕坐标和数学坐标，分别取 x、y 的较小值与较大值。
        double minX = Math.min(upperLeft.getXPos(), lowerRight.getXPos());
        double minY = Math.min(upperLeft.getYPos(), lowerRight.getYPos());
        double width = Math.abs((double) upperLeft.getXPos() - lowerRight.getXPos());
        double height = Math.abs((double) upperLeft.getYPos() - lowerRight.getYPos());
        Random random = new Random(42);
        Circle[] circles = new Circle[amount];
        for (int i = 0; i < amount; i++) {
            float radius = random.nextFloat() * maxRadius;
            Point center = new Point((float) (minX + random.nextDouble() * width),
                    (float) (minY + random.nextDouble() * height));
            circles[i] = new Circle(radius, center);
        }
        return circles; // 约束的是圆心范围，圆的边缘可能超出矩形。
    }

    public static Circle max(Circle... circles) {
        if (circles.length == 0) {
            throw new IllegalArgumentException("至少提供一个圆");
        }
        Circle largest = circles[0];
        for (Circle circle : circles) {
            if (circle.getArea() > largest.getArea()) { largest = circle; }
        }
        return largest;
    }

    public static void sort(Circle[] circles) {
        // Comparator 和方法引用会在后续章节学习；此处先理解“按面积排序”的意图。
        Arrays.sort(circles, Comparator.comparingDouble(Circle::getArea));
    }
}
