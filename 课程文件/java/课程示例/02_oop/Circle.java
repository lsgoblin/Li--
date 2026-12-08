import java.util.Objects;

/** 对应 Lec-2 第 12 页 Practice 1：圆通过组合持有一个 Point，供 CirclePractice 使用。 */
public class Circle {
    private float radius;
    private Point center;

    public Circle() { this(1, new Point()); }
    public Circle(float radius) { this(radius, new Point()); }
    public Circle(float radius, Point center) {
        setRadius(radius);
        setCenter(center);
    }
    public float getRadius() { return radius; }
    public final void setRadius(float radius) {
        if (!Float.isFinite(radius) || radius < 0) {
            throw new IllegalArgumentException("半径必须是非负有限数");
        }
        this.radius = radius;
    }
    // 复制点，避免外部改动传入的 Point 后，圆心被悄悄改变。
    public Point getCenter() { return new Point(center.getXPos(), center.getYPos()); }
    public final void setCenter(Point center) {
        Objects.requireNonNull(center, "圆心不能为空");
        this.center = new Point(center.getXPos(), center.getYPos());
    }
    public double getArea() { return Math.PI * radius * radius; }
    @Override
    public String toString() {
        return String.format(java.util.Locale.ROOT, "圆：圆心=%s，半径=%.2f，面积=%.2f", center, radius, getArea());
    }
}
