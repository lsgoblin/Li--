/** 对应 Lec-2 第 12 页 Practice 1：点是一个有状态的对象，供 CirclePractice 使用。 */
public class Point {
    private float xPos;
    private float yPos;

    public Point() { this(0, 0); }
    public Point(float xPos, float yPos) {
        setXPos(xPos);
        setYPos(yPos);
    }
    public float getXPos() { return xPos; }
    public float getYPos() { return yPos; }
    public final void setXPos(float xPos) {
        if (!Float.isFinite(xPos)) { throw new IllegalArgumentException("坐标必须为有限数"); }
        this.xPos = xPos;
    }
    public final void setYPos(float yPos) {
        if (!Float.isFinite(yPos)) { throw new IllegalArgumentException("坐标必须为有限数"); }
        this.yPos = yPos;
    }
    @Override
    public String toString() { return "(" + xPos + ", " + yPos + ")"; }
}
