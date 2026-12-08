/**
 * 对应 Lec-2 第 13~17、31 页：静态嵌套类、内部类、局部类、匿名类、枚举。
 * 观察：内部类可以读取外部对象的 private 字段；静态嵌套类不绑定外部对象。
 * 练习：给枚举添加 FINISHED 状态，并观察枚举字段与方法的作用。
 */
public class NestedClassesAndEnums {
    private String courseName = "Java 课程";

    static class Header {
        String title() { return "课程学习记录"; }
    }

    class Lesson {
        String title() { return courseName + "：第一课"; }
    }

    enum Status {
        READY("准备中"), LEARNING("学习中");
        private final String label;
        Status(String label) { this.label = label; }
        String label() { return label; }
    }

    public static void main(String[] args) {
        System.out.println(new Header().title());
        NestedClassesAndEnums course = new NestedClassesAndEnums();
        Lesson lesson = course.new Lesson(); // 内部类实例需要关联一个外部类实例。
        System.out.println(lesson.title());
        String topic = "局部类"; // effectively final：赋值后不再修改。
        class Reminder {
            String text() { return "正在学习：" + topic; }
        }
        System.out.println(new Reminder().text());
        Runnable task = new Runnable() { // 一次性实现接口的匿名类。
            @Override
            public void run() { System.out.println("匿名类执行任务"); }
        };
        task.run(); // 普通方法调用；此处没有启动新线程。
        for (Status status : Status.values()) {
            System.out.println(status.name() + "：" + status.label());
        }
        // 补充：Java 16 起内部类允许声明 static 成员；旧版课件的限制有版本背景。
    }
}
