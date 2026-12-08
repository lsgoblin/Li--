import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.util.Arrays;
import java.util.Comparator;

/**
 * 对应 Lec-3.3 第 5~15 页：自定义注解、运行期保留、Class、Field、Method。
 * 观察：注解只保存元数据；下面的程序主动读取它后，才能产生具体效果。
 * 练习：把 RUNTIME 改成 CLASS，预测 getAnnotation 是否还能读到注解。
 */
public class AnnotationsAndReflection {
    @Retention(RetentionPolicy.RUNTIME) // 反射读取注解必须在运行期仍然保留。
    @Target(ElementType.TYPE)
    @interface CourseInfo {
        String teacher();
        int lesson() default 3;
    }

    @CourseInfo(teacher = "Java 教师")
    public static class Course {
        public String title = "Java 入门"; // 为演示公开字段反射而设；普通设计应优先封装。
        private int capacity = 30;
        public Course() { }
        public String greet(String student) { return "欢迎" + student + "学习" + title; }
        @Override public String toString() { return title + "，容量=" + capacity; }
    }

    public static void main(String[] args) throws ReflectiveOperationException {
        Class<Course> type = Course.class;
        System.out.println("三种 Class 获取方式一致：" +
                (type == new Course().getClass() && type == Class.forName(type.getName())));
        CourseInfo info = type.getAnnotation(CourseInfo.class);
        if (info != null) { // 练习中若改成 CLASS，则无法在运行时读取。
            System.out.println("注解元数据：教师=" + info.teacher() + "，课次=" + info.lesson());
        }
        Field[] fields = type.getDeclaredFields(); // 包括自己声明的 private 字段，不包括继承字段。
        Arrays.sort(fields, Comparator.comparing(Field::getName)); // 反射不保证返回顺序。
        for (Field field : fields) {
            System.out.println("声明字段：" + field.getName() + "，类型=" + field.getType().getSimpleName());
        }
        Course course = type.getDeclaredConstructor().newInstance();
        Field title = type.getField("title"); // getField 仅查 public 字段，包含继承字段。
        title.set(course, "Java 反射");
        System.out.println("反射读取字段：" + title.get(course));
        Method greet = type.getMethod("greet", String.class);
        System.out.println("反射调用方法：" + greet.invoke(course, "小李"));
        System.out.println("正常调用对照：" + course.greet("小李"));
        // getMethods 包含继承的 public 方法；getDeclaredMethods 只看本类声明。
        // 日常代码优先直接调用；反射缺少同等的编译期类型检查，也受访问控制与模块边界约束。
    }
}
