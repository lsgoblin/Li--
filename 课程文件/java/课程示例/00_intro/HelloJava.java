/**
 * 对应 Lec-0、Lec-1 第 6~8、17 页：第一个 Java 程序。
 * 学习目标：认清类、main 入口、语句和三种注释。
 * 运行：javac -encoding UTF-8 HelloJava.java，然后 java HelloJava。
 * 观察：修改下方文字，再次编译运行，比较输出。
 */
public class HelloJava {
    // public 类名必须与文件名 HelloJava.java 一致；Java 区分大小写。
    public static void main(String[] args) {
        /* main 是程序入口；String[] args 接收命令行参数。
         * .java 源码经 javac 编译成 .class 字节码，由 java 启动 JVM 执行。
         * JDK 提供开发工具；JVM 执行字节码；标准库提供 String 等常用类型。 */
        System.out.println("你好，Java！");
        System.out.println("先预测结果，再运行，再修改，这是学习示例的推荐顺序。");
        System.out.println("命令行参数数量：" + args.length);
        for (String arg : args) {
            System.out.println("收到参数：" + arg);
        }
    }
}
