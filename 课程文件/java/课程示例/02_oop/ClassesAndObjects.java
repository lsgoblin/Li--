/**
 * 对应 Lec-2 第 2~11 页：封装、构造器、this、static、final。
 * 观察：两名学生的分数各自保存，学生总数由所有对象共享。
 * 练习：尝试设置 101 分，观察参数校验如何保护对象的有效状态。
 */
public class ClassesAndObjects {
    public static void main(String[] args) {
        Student first = new Student("小李", 85);
        Student second = new Student("小王");
        second.setScore(92);
        System.out.println(first);
        System.out.println(second);
        System.out.println("学生总数：" + Student.getCount()); // static 方法用类名调用。
        // first.score = -1; // private 字段不能在这里直接访问。
        // 声明了任意构造器后，编译器就不再自动补充无参构造器。
    }
}

// 一个文件可含多个顶层类，但最多一个 public 顶层类，且名称与文件名相同。
class Student {
    private final String name; // final 引用只能赋值一次；这里 String 本身也不可变。
    private int score;
    private static int count;
    public static final int MAX_SCORE = 100;

    Student(String name) {
        this(name, 0); // 构造器链：转交给另一个构造器。
    }

    Student(String name, int score) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("姓名不能为空");
        }
        this.name = name; // this.name 是字段，右侧 name 是参数。
        setScore(score);
        count++;
    }

    public int getScore() { return score; }

    public final void setScore(int score) {
        if (score < 0 || score > MAX_SCORE) {
            throw new IllegalArgumentException("成绩必须在 0~100 之间");
        }
        this.score = score;
    }

    public static int getCount() { return count; }

    @Override
    public String toString() { return name + "：" + score + " 分"; }
}
