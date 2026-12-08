/**
 * 对应 Lec-2 第 19~32 页，包含 Practice 3：继承、抽象类、接口、多态。
 * 观察：同一个 Shape[] 中的不同对象，调用 getArea 时执行各自的实现。
 * 练习：增加一个梯形类，主程序的遍历循环是否需要修改？
 */
public class ShapePractice {
    interface Relatable {
        int compare(Relatable other);
        default boolean largerThan(Relatable other) { return compare(other) > 0; }
        static String meaning() { return "比较结果：负数较小，0 相等，正数较大"; }
    }

    abstract static class Shape implements Relatable {
        private final String name;
        protected Shape(String name) { this.name = name; }
        public abstract double getArea();
        protected abstract String details();
        public final void print() {
            System.out.printf(java.util.Locale.ROOT, "%s：%s，面积=%.2f%n", name, details(), getArea());
        }
        @Override
        public int compare(Relatable other) {
            if (!(other instanceof Shape)) {
                throw new IllegalArgumentException("只能与图形比较面积");
            }
            Shape shape = (Shape) other; // instanceof 检查后再向下转型。
            return Double.compare(getArea(), shape.getArea());
        }
        protected static double valid(double value) {
            if (!Double.isFinite(value) || value < 0) {
                throw new IllegalArgumentException("尺寸必须为非负有限数");
            }
            return value;
        }
    }

    static class Circle extends Shape {
        private final double radius;
        Circle(double radius) { super("圆"); this.radius = valid(radius); }
        @Override public double getArea() { return Math.PI * radius * radius; }
        @Override protected String details() { return "半径=" + radius; }
    }
    static class Ellipse extends Shape {
        private final double a, b;
        Ellipse(double a, double b) { super("椭圆"); this.a = valid(a); this.b = valid(b); }
        @Override public double getArea() { return Math.PI * a * b; }
        @Override protected String details() { return "半轴=" + a + ", " + b; }
    }
    static class Rectangle extends Shape {
        private final double width, height;
        Rectangle(double width, double height) { this("矩形", width, height); }
        protected Rectangle(String name, double width, double height) {
            super(name); this.width = valid(width); this.height = valid(height);
        }
        @Override public double getArea() { return width * height; }
        @Override protected String details() { return "宽=" + width + "，高=" + height; }
    }
    static final class Square extends Rectangle { // final 类不能再被继承。
        Square(double edge) { super("正方形", edge, edge); }
    }
    static class Triangle extends Shape {
        private final double base, altitude;
        Triangle(double base, double altitude) {
            super("三角形"); this.base = valid(base); this.altitude = valid(altitude);
        }
        @Override public double getArea() { return base * altitude / 2; }
        @Override protected String details() { return "底=" + base + "，高=" + altitude; }
    }

    public static void main(String[] args) {
        Shape[] shapes = {new Circle(2), new Ellipse(3, 2), new Rectangle(3, 4),
                new Triangle(3, 4), new Square(3)};
        for (Shape shape : shapes) {
            shape.print(); // 实例方法按对象的实际类型分派。
        }
        System.out.println(Relatable.meaning());
        System.out.println("圆与矩形比较：" + shapes[0].compare(shapes[2])); // 1。
        System.out.println("正方形比三角形大：" + shapes[4].largerThan(shapes[3])); // true。
        // 抽象类不能 new；接口提供行为约定；重载是参数不同，重写是子类实现父类方法。
    }
}
