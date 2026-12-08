# Java 课件速通指南（面向熟悉 C++ 的学习者）

资料范围：`Lec-0`～`Lec-5`、`课程示例`、`gradebook-demo`、`gradebook-ai`。课表的 2026 年 10 月 21 日是 Programming Examination；课件没有明确考试范围。本指南按“能读懂并写出 Java 程序”优先排序。

## 一、最快的学习顺序

| 时间 | 学什么 | 对应课件 | 立即读的代码 | 达标标准 |
| --- | --- | --- | --- | --- |
| 0～25 分钟 | 程序结构、类型、数组、字符串 | Lec-0；Lec-1 p9～34 | `00_intro/HelloJava.java`；`01_fundamentals/VariablesAndOperators.java`、`ArraysAndArrayList.java`、`StringsAndMethods.java` | 能解释 `main`、`String`、`==/equals`、数组赋值和复制 |
| 25～65 分钟 | 类、对象、继承、接口、多态 | Lec-2 p2～32 | `02_oop/ClassesAndObjects.java`、`PassByValue.java`、`ShapePractice.java` | 能写构造器、封装字段、重写方法，并预测多态调用 |
| 65～100 分钟 | 异常、泛型、集合 | Lec-3.1；Lec-3.2 | `03_exceptions/ExceptionBasics.java`；`04_generics_collections/GenericsDemo.java`、`CollectionsDemo.java` | 能区分 `throw/throws`、选用 List/Set/Map、写 `? extends/super` |
| 100～125 分钟 | Lambda、Stream、注解、反射、测试 | Lec-3.3；Lec-3.4 | `05_modern_annotations_reflection` 两个示例；`06_junit` | 能读懂流流水线、`@Test` 和 `assertThrows` |
| 125～155 分钟 | AI 辅助开发与 GradeBook | Lec-4 | `gradebook-demo` 的 `Student.java`、`GradeBook.java`、测试 | 能从规则写边界测试；知道测试通过的证据是什么 |
| 155～185 分钟 | 运行时 AI、RAG、工具循环 | Lec-5 | `gradebook-ai` 的 `FeedbackSession.java`、`FeedbackValidator.java` | 能画出“检索→模型→校验→人工审核”链条 |

每读一个示例都做三件事：**先预测输出 → 运行核对 → 改一处并解释变化**。示例总览和运行方法见 `课程示例/README.md`；普通示例用 JDK 17+ 即可。

## 二、C++ 到 Java：先修正脑中的模型

| 主题 | C++ 经验 | Java 应记住的规则 |
| --- | --- | --- |
| 编译运行 | 本机机器码为主 | `javac` 把 `.java` 编成 `.class` 字节码，JVM 执行；入口是 `public static void main(String[] args)`。见 Lec-1 p6～8、17。 |
| 对象与内存 | 可有栈对象、指针、引用、RAII | `new` 创建对象，变量持有引用；没有指针算术。垃圾回收管理内存；文件等资源用 `try-with-resources` 关闭。见 Lec-2 p6～7；Lec-3.1 p6。 |
| 参数传递 | 值/引用/指针可选 | **始终按值传递**。传对象时复制的是引用值：能修改同一对象，不能把调用方变量改为另一个对象。见 `PassByValue.java`。 |
| 字符串 | `std::string` 可变，`==` 比内容 | `String` 不可变；引用的 `==` 比对象身份，文本内容用 `.equals()`；频繁拼接可用 `StringBuilder`。见 Lec-1 p31～34。 |
| 数组和容器 | `vector` 可增长、复制通常复制元素 | `int[]` 长度固定；`a=b` 共享同一数组。`Arrays.copyOf` 创建新的一维数组；`ArrayList<Integer>` 可增长。数组 `.length`，列表 `.size()`。见 Lec-1 p20～24。 |
| 多态 | 通常需要 `virtual` | Java 可重写的实例方法默认动态派发；`static` 方法是隐藏，`private/final` 方法不能被重写。`@Override` 让编译器核对意图。见 Lec-2 p19～28。 |
| 泛型 | 模板实例化、可用基本类型 | Java 泛型主要在编译期检查并发生类型擦除；类型参数必须是引用类型，如 `List<Integer>`。`List<Integer>` 不是 `List<Number>` 的子类型。见 Lec-3.2 p3～12。 |
| 相等性 | `operator==` 可以为类定义 | Java 不能给普通类重载 `==`；对象内容相等通常实现 `equals`，作哈希键还需一致的 `hashCode`。见 Lec-3.2 p14。 |

### 三个必须亲自预测的例子

```java
String a = new String("Java");
String b = new String("Java");
System.out.println(a == b);       // false：两个对象
System.out.println(a.equals(b));  // true：文本相同

int[] x = {1, 2};
int[] y = x;
y[0] = 9;
System.out.println(x[0]);         // 9：共享一个数组
```

```java
static void change(int[] p) {
    p[0] = 7;            // 修改共享对象，调用方能看到
    p = new int[]{8};    // 只改形参中的引用副本，调用方看不到这个重新赋值
}
```

## 三、按课件抓住每章的主线

### Lec-1：基础语法

- **类型**：8 种基本类型是 `byte short int long float double boolean char`；`String` 是对象。字段有默认值，局部变量必须先赋值。`long` 字面量常用 `L`，`float` 常用 `F`。（p9～12）
- **表达式与控制流**：`5 / 2 == 2`；`&&`、`||` 短路；`if/switch/for/while/do-while` 与 C++ 类似。`instanceof` 检查对象类型。（p13～19）
- **数组**：`int[] a = new int[3]`；二维数组是“数组的数组”，每行可不同长；`Arrays.sort`、`Arrays.equals` 是常用工具。（p20～23）
- **容器与包装类**：`ArrayList<Integer>` 对应常见的动态顺序表用法；自动装箱能把 `int` 变成 `Integer`，但 `null` 自动拆箱会抛 `NullPointerException`。（p24～27）
- **文本**：`substring(begin, end)` 的 `end` 不包含；`replaceAll` 用正则，`replace` 按普通文本替换；`StringBuilder` 可变。（p31～34）

### Lec-2：面向对象

- **类的最小骨架**：`private` 字段、构造器、公开方法。`this.field` 指当前对象；`this(...)` 调同类构造器；`super(...)` 调父类构造器。（p2～7、23）
- **`static` 与 `final`**：`static` 属于类；`final` 字段只能赋值一次，若字段是引用，所指对象本身未必不可变。`static final` 常定义常量。（p10～11）
- **继承**：类只继承一个直接父类，可以实现多个接口。重载看参数表；重写看子类同签名的实例方法。父类型变量指向子对象时，实例方法由实际对象类型决定。（p19～29）
- **抽象类与接口**：抽象类适合共享状态和实现；接口表达可由不相关类共同遵守的行为。`ShapePractice.java` 同时展示两者。（p25～30）
- **嵌套类和枚举**：普通内部类绑定外部对象；静态嵌套类不用。枚举可有字段、构造器和方法。（p13～17）

### Lec-3.1：异常

- `throw new X(...)` 是抛出异常；方法声明上的 `throws X` 是告知调用者可能抛出。
- `Exception` 中不属于 `RuntimeException` 的受检异常通常必须捕获或声明；`RuntimeException` 及 `Error` 非受检。`catch` 顺序先子类后父类。（p4～8）
- `try (resource)` 自动关闭资源；包装异常时保留 `cause`，排错才找得到原始失败。见 `ResourcesAndChainedExceptions.java`。（p9）

### Lec-3.2：泛型与集合

```java
List<Integer> ints = new ArrayList<>();
// List<Number> nums = ints;            // 编译错误：Java 泛型不协变
List<? extends Number> source = ints;    // 适合读取 Number
List<? super Integer> target = new ArrayList<Number>(); // 可写入 Integer
target.add(42);
```

记忆法：**PECS**，Producer `extends`，Consumer `super`。`List` 有序可重复；`Set` 去重；`Map` 是键值对，独立于 `Collection` 层次；`Queue` 是队列。`HashMap/HashSet` 不保证遍历顺序，`LinkedHash...` 保插入顺序，`Tree...` 按键排序。（p8～16）

### Lec-3.3 和 Lec-3.4：现代语法与测试

- Lambda 对应 C++ lambda 的常见用途，但 Java 的目标类型通常是**单抽象方法接口**，如 `Predicate<String>`。`String::toUpperCase` 是方法引用。（Lec-3.3 p2）
- Stream 的 `filter/map/distinct/sorted` 为中间操作，终止操作如 `toList/count` 才触发执行；同一个 Stream 只能消费一次。`Stream.toList()` 结果不可修改。（p3～4）
- 注解是元数据。`@Override` 由编译器检查，JUnit 的 `@Test` 由测试引擎处理；自定义注解要在运行时反射读取，需 `@Retention(RUNTIME)`。反射可查类、字段和方法，但失去部分编译期检查。（p5～15）
- JUnit 核心是 **准备→执行→断言**；`assertEquals(expected, actual)`；`assertThrows(X.class, () -> action())`；`@BeforeEach` 为每个测试准备新状态；参数化测试覆盖边界。（Lec-3.4 p2～7）

### Lec-4：AI 辅助 Java 开发

这讲的重点是**需求有可检验的边界，然后用工具输出验证实现**。GradeBook 的规则示例：成绩 0～100；60 分恰好及格；没成绩的平均值是 `OptionalDouble.empty()`；无效成绩应在存储前拒绝。（p17～24）

流程：`spec.md` 明确规则与验收例 → 设计类/方法签名 → 拆任务 → 实现 → 用 JUnit 和差异检查核验 → 审查并决定。测试全绿只能证明实际运行过的断言，遗漏 60 这个边界就可能把 `>=` 错写成 `>`。（p12～14、25～30）

读 `gradebook-demo/GradeBook.java` 时重点看 `Map<String, Student>`、`Map<String, List<Integer>>`、`addScore` 先校验再写入、`average()` 的流操作、`failingStudents()` 返回 `List.copyOf`。`Student.java` 的 `record` 适合这种简单的数据对象。

### Lec-5：在 Java 程序运行时接入 AI

五层能力按顺序叠加：**调用模型 → 约束输出结构 → 提供上下文 → 允许调用工具 → 有上限的循环**。（p11～13）

1. Java 读 GradeBook 的真实分数与课件片段，组合消息发给模型；模型只看得到请求里带上的内容。（p12、14～18、22）
2. 模型返回 JSON；`FeedbackValidator` 检查字段、类型、长度、风险是否符合真实分数，并核对引用的片段 ID 是否确实给过模型。JSON 能解析不等于内容正确。（p19～21、28）
3. RAG：将课件切片并建立索引，按问题检索片段，再把片段给模型生成带来源的回答。关键词检索抓精确术语，向量检索抓语义近似，示例用 RRF 合并排名。（p23～27）
4. 工具调用：模型提出 `searchNotes` 或 `getClassAverage`，Java 检查允许列表和参数后才执行。`FeedbackSession` 最多进行 3 轮工具调用，并在后续请求中重发必要的会话历史。（p30～36）
5. 模型结果只是待审核草稿；离线测试用 `FakeModelClient`，还能验证越权工具、虚构引用、错误风险和超时。（p39～42）

把 `gradebook-ai` 看作 Lec-1～3.4 的综合：`record/enum` 表示数据，`Map/List` 存状态，接口 `ModelClient` 隔离真实/假模型，异常与测试处理失败，`HttpClient` 调 API，检索模块提供上下文。

## 四、五道自测题（先口答，再看答案）

1. `String x = new String("a"); String y = new String("a");` 中 `x == y`、`x.equals(y)` 各是什么？
2. `List<Integer>` 能否赋给 `List<Number>`？要读一组任意数字，形参怎么写？
3. `Shape s = new Circle(2); s.getArea()` 调哪一个类的方法？`static` 同名方法也这样分派吗？
4. 成绩 60 是否及格？要防止把 `>=` 写成 `>`，至少测试哪三个值？
5. 模型生成的引用 ID 在课件中存在，但本次请求没给模型，能否接受？为什么？

**答案**：1. `false`、`true`。2. 不能；`List<? extends Number>`。3. `Circle` 的实例方法；静态方法不按实际对象动态分派。4. 是；59、60、61。5. 不能；只能引用 Java 本次会话实际提供过的片段，否则属于无依据引用。

## 五、优先处理的代码阅读细节

- `GenericsDemo.java` 中 `sum`、`addScores`、`first` 等方法写好了，但当前 `main` 只实际调用了 `Box<Integer>`；学习通配符时要直接读这些方法体，不能把顶部注释当成运行结果。
- 课件 Lec-2 p15 提到“内部类不能定义 static 成员”，这反映旧版 Java 限制；当前示例面向 Java 17，`NestedClassesAndEnums.java` 已标出版本差异。
- `finalize()` 和 `System.gc()` 在 Lec-2 p7 被介绍，但写现代 Java 资源清理时应学习 Lec-3.1 示例中的 `try-with-resources`。
- `Assignment A` 是另一份项目任务书：所有组都要做带 RAG 与页码引用的 IntelliJ 课程助教插件；B 组、C 组有不同扩展要求。它是项目交付要求，不是 Lec-0～5 的语法知识清单。

---

# 逐章详解与代码例题

下面的每个小节都配有代码。先在纸上预测输出，再对照解释。代码与课程文件是同一知识点；这里故意把例子缩小，以便你看清机制。普通例子可保存为与 `public class` 同名的 `.java` 文件，用 `javac -encoding UTF-8 --release 17 文件名.java` 编译，再用 `java 类名` 运行。

## 0. Java 程序怎样启动（Lec-0；Lec-1 p6～8、17）

```java
public class StartHere {
    public static void main(String[] args) {
        System.out.println("Hello, Java");
        System.out.println("参数个数=" + args.length);
    }
}
```

保存为 `StartHere.java`，运行 `javac -encoding UTF-8 StartHere.java`，然后 `java StartHere A B`，会得到 `Hello, Java` 和 `参数个数=2`。一个 `.java` 源文件编译为 `.class` 字节码，JVM 从 `main` 进入。`String[] args` 是命令行参数数组。若顶层类是 `public`，文件名必须与类名一致。对照课程中的 `课程示例/00_intro/HelloJava.java`。

## 1. 基本类型、表达式、字符串与数组（Lec-1）

### 1.1 基本类型和运算符（p9～16）

```java
public class NumberPuzzle {
    public static void main(String[] args) {
        int n = 5;
        long big = 8_000_000_000L;
        double d = 2.0;
        System.out.println(n / 2);     // 2：两边都是整数
        System.out.println(n / d);     // 2.5：有 double 参与
        System.out.println((int) 3.9); // 3：强制转换截去小数
        System.out.println(big > n);   // true
    }
}
```

八种基本类型：`byte short int long float double boolean char`。`String` 是引用类型。Java 的局部变量必须赋值后才读；类字段会得到默认值。`&&` 和 `||` 会短路，`&` 和 `|` 用在整数上则按位计算。与 C++ 一样，整数除法会截断；别把 `5 / 2` 直接赋给 `double` 后误以为会变成 `2.5`。对照 `VariablesAndOperators.java`。

### 1.2 `String` 和方法（p31～34；Lec-2 p4～5）

```java
public class StringPuzzle {
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }

    public static void main(String[] args) {
        String a = new String("Java");
        String b = new String("Java");
        System.out.println(a == b);             // false：不同对象
        System.out.println(a.equals(b));        // true：内容相同
        System.out.println(a.substring(1, 3));  // av；右端不含 3
        System.out.println(a.replace("J", "L")); // Lava
        System.out.println(a);                   // Java；原对象没变
        System.out.println(new StringBuilder(a).append("17")); // Java17
        System.out.println(add(2, 3));          // 5；按参数类型选择重载
    }
}
```

Java 的 `String` 不可变；`replace`、`trim` 等返回新字符串。内容比较用 `equals`，可变文本用 `StringBuilder`。方法重载依赖方法名与参数类型，不能仅靠返回类型区分。C++ 的 `std::string ==` 会比较内容，迁移时尤其要改这个习惯。对照 `StringsAndMethods.java`。

### 1.3 数组、引用和 `ArrayList`（p20～26）

```java
import java.util.ArrayList;
import java.util.Arrays;

public class ArrayPuzzle {
    public static void main(String[] args) {
        int[] a = {1, 2};
        int[] alias = a;
        alias[0] = 9;
        int[] copy = Arrays.copyOf(a, a.length);
        copy[0] = 7;
        System.out.println(Arrays.toString(a)); // [9, 2]
        System.out.println(a.length);           // 2

        ArrayList<Integer> list = new ArrayList<>();
        list.add(10);
        list.add(20);
        list.remove(0);                          // 删除下标 0，不是值 0
        System.out.println(list.get(0));         // 20
        System.out.println(list.size());         // 1
    }
}
```

数组长度固定，赋值只复制引用值；`Arrays.copyOf` 才创建新的一维数组。`ArrayList<Integer>` 可增长，泛型参数要用包装类 `Integer`，不能写 `ArrayList<int>`。`remove(int)` 与 `remove(Object)` 是重载；要按值删除数字可写 `list.remove(Integer.valueOf(20))`。对照 `ArraysAndArrayList.java`。

## 2. 类、参数传递、继承与接口（Lec-2）

### 2.1 封装、构造器、`this/static/final`（p2～11）

```java
public class StudentDemo {
    static class Student {
        private final String name;
        private int score;
        private static int count;

        Student(String name) { this(name, 0); }
        Student(String name, int score) {
            this.name = name;       // 左边字段，右边形参
            setScore(score);        // 通过方法维持合法状态
            count++;
        }
        void setScore(int value) {
            if (value < 0 || value > 100) throw new IllegalArgumentException();
            score = value;
        }
        int getScore() { return score; }
        static int getCount() { return count; }
    }

    public static void main(String[] args) {
        Student a = new Student("Li", 85);
        Student b = new Student("Wang");
        System.out.println(a.getScore() + "," + b.getScore()); // 85,0
        System.out.println(Student.getCount());               // 2
    }
}
```

`private` 保证调用方不能绕过 `setScore` 写非法值。`this(...)` 调用本类另一个构造器，必须是构造器首句。`static count` 全类共享；`final name` 在构造时赋值后不能重新赋值。Java 没有 C++ 式析构器；资源关闭单独处理。对照 `ClassesAndObjects.java`。

### 2.2 Java 永远按值传参（p5）

```java
public class PassingPuzzle {
    static void change(int[] p) {
        p[0] = 99;           // 改的是共同指向的数组
        p = new int[]{7, 8}; // 只改形参的引用副本
    }
    public static void main(String[] args) {
        int[] a = {1, 2};
        change(a);
        System.out.println(a[0] + "," + a.length); // 99,2
    }
}
```

这不是 C++ 的“引用传参”。Java 把调用方的引用值复制给 `p`；两个引用起初都指向原数组，所以 `p[0]` 可改原数组，但重新赋值 `p` 不影响 `a`。对照 `PassByValue.java`。

### 2.3 继承、抽象类、接口和动态派发（p19～30）

```java
public class PolymorphismPuzzle {
    interface Printable { void print(); }
    abstract static class Shape implements Printable {
        abstract double area();
        public void print() { System.out.println(area()); }
    }
    static class Circle extends Shape {
        private final double r;
        Circle(double r) { this.r = r; }
        @Override double area() { return Math.PI * r * r; }
    }
    static class Square extends Shape {
        private final double edge;
        Square(double edge) { this.edge = edge; }
        @Override double area() { return edge * edge; }
    }
    public static void main(String[] args) {
        Shape[] shapes = {new Circle(1), new Square(2)};
        for (Shape s : shapes) s.print(); // 约 3.14159；然后 4.0
    }
}
```

`Shape` 不能直接 `new`，`area()` 由具体子类实现。父类的 `print()` 调用 `area()` 时，仍按对象真实类型分派；这对应 C++ 的虚函数，但 Java 可重写的实例方法默认具备这种行为。`@Override` 能阻止签名写错。接口定义行为约定；类只能 `extends` 一个类，却可 `implements` 多个接口。对照 `ShapePractice.java`。

## 3. 异常和资源管理（Lec-3.1 p2～11）

```java
public class ExceptionPuzzle {
    static int parseScore(String text) {
        int value = Integer.parseInt(text); // 非数字抛 NumberFormatException
        if (value < 0 || value > 100) throw new IllegalArgumentException("范围错误");
        return value;
    }
    public static void main(String[] args) {
        for (String s : new String[]{"85", "abc", "101"}) {
            try {
                System.out.println(parseScore(s));
            } catch (NumberFormatException e) {
                System.out.println("不是整数");
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            } finally {
                System.out.println("处理结束");
            }
        }
    }
}
```

输出依次是 `85/处理结束`、`不是整数/处理结束`、`范围错误/处理结束`。`NumberFormatException` 是 `IllegalArgumentException` 的子类，故先捕获子类。`throw` 真正抛出一个对象；`throws` 写在方法声明上，说明异常可能向调用方传播。受检异常通常必须捕获或声明，运行时异常不强制。读文件时看 `ResourcesAndChainedExceptions.java` 的 `try (BufferedReader reader = ...)`：它离开块时自动关闭，还会在包装异常时保存原始 `cause`。

## 4. 泛型、集合与 PECS（Lec-3.2 p3～16）

```java
import java.util.*;

public class CollectionPuzzle {
    static double sum(List<? extends Number> source) {
        double total = 0;
        for (Number n : source) total += n.doubleValue();
        return total;
    }
    static void addOne(List<? super Integer> target) { target.add(1); }

    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(List.of(2, 3));
        System.out.println(sum(nums)); // 5.0
        addOne(nums);
        System.out.println(nums);      // [2, 3, 1]
        Set<Integer> unique = new HashSet<>(nums);
        System.out.println(unique.size()); // 3；不依赖 HashSet 的打印顺序
        Map<String, Integer> counts = new HashMap<>();
        counts.merge("java", 1, Integer::sum);
        counts.merge("java", 1, Integer::sum);
        System.out.println(counts.get("java")); // 2
    }
}
```

`List<Integer>` 不可直接当成 `List<Number>`；否则就可能向整数列表塞入浮点数。`? extends Number` 保证读出来至少是 `Number`，适合生产数据的参数；`? super Integer` 保证可写入 `Integer`，适合消费数据的参数，简记 PECS。类型擦除意味着运行时没有独立的 `List<Integer>` 类。`List` 可重复、`Set` 去重、`Map` 存键值对。对照 `GenericsDemo.java` 和 `CollectionsDemo.java`。

## 5. Lambda、Stream、注解与反射（Lec-3.3）

### 5.1 Lambda 与 Stream（p2～4）

```java
import java.util.List;

public class StreamPuzzle {
    public static void main(String[] args) {
        List<String> names = List.of("Li", "Wang", "Chen", "Wang");
        List<String> result = names.stream()
                .filter(s -> s.length() > 2)
                .map(String::toUpperCase)
                .distinct()
                .sorted()
                .toList();
        System.out.println(result); // [CHEN, WANG]
    }
}
```

Lambda 把行为传给方法，Java 用只有一个抽象方法的函数式接口承接；这里 `filter` 接受谓词。`String::toUpperCase` 是方法引用。`filter/map/distinct/sorted` 是惰性的中间操作；`toList()` 是终止操作，才启动计算。这个结果列表不可修改，同一个 Stream 不能再次消费。对照 `LambdaAndStreams.java`。

### 5.2 注解与反射（p5～15）

```java
import java.lang.annotation.*;

public class ReflectionPuzzle {
    @Retention(RetentionPolicy.RUNTIME)
    @Target(ElementType.TYPE)
    @interface Label { String value(); }

    @Label("课程")
    static class Course { public String title = "Java"; }

    public static void main(String[] args) throws Exception {
        Class<Course> type = Course.class;
        System.out.println(type.getAnnotation(Label.class).value()); // 课程
        Course obj = type.getDeclaredConstructor().newInstance();
        System.out.println(type.getField("title").get(obj));          // Java
    }
}
```

注解自己不会自动执行逻辑；上例是代码主动反射读取 `@Label`。`RUNTIME` 表示运行时仍保留注解；`getField` 查公开字段，`getDeclaredFields` 可列本类声明的私有字段。反射常用于框架，但一般业务代码优先直接调用，因为直接调用更容易得到编译期类型检查。对照 `AnnotationsAndReflection.java`。

## 6. JUnit：把规则变成可重复的检查（Lec-3.4 p2～7）

下面是 **JUnit 测试类**，由 JUnit 运行，不需要 `main`；依赖与运行方式见 `课程示例/06_junit`。

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CounterTestExample {
    @Test
    void incrementAddsOne() {
        Counter counter = new Counter(0); // Arrange
        counter.increment();               // Act
        assertEquals(1, counter.getCount()); // Assert：期望在前，实际在后
    }

    @Test
    void rejectsNegativeInitialValue() {
        assertThrows(IllegalArgumentException.class, () -> new Counter(-1));
    }
}
```

`@BeforeEach` 可在每个测试前创建新对象，避免测试互相依赖；`@ParameterizedTest` 能用 59、60、61 一次覆盖边界。失败时先看失败方法、断言行、`expected/actual`，不要只看“测试红了”。课程源码在 `06_junit/src/main/java/Counter.java` 与 `src/test/java/CounterTest.java`。

## 7. AI 辅助开发：先定规则，再验代码（Lec-4 p12～30）

以下是课程 `GradeBook` 思路的缩小版：规则是“0～100 有效，60 恰好及格”。

```java
class GradeRules {
    static void validateScore(int score) {
        if (score < 0 || score > 100)
            throw new IllegalArgumentException("score must be 0-100");
    }
    static boolean isPassing(int score) { return score >= 60; }
}

// 对应的 JUnit 边界测试：
// assertFalse(GradeRules.isPassing(59));
// assertTrue(GradeRules.isPassing(60));
// assertTrue(GradeRules.isPassing(61));
// assertThrows(IllegalArgumentException.class, () -> GradeRules.validateScore(101));
```

课件的教学重点是：自然语言“及格”有歧义，先把 **60 是否及格、非法值怎么处理、空成绩怎么算** 写成验收例，再让人或 AI 实现。`isPassing` 若误写 `> 60`，只测 59 和 61 会漏掉错误，测 60 才能抓到。GradeBook 项目中的 `Student` 用 `record`，`GradeBook` 用 `Map<String, List<Integer>>` 保存分数，并用 `OptionalDouble.empty()` 表示尚无平均分。对照 `gradebook-demo/src/main/java/edu/example/gradebook/GradeBook.java` 和测试。

## 8. 运行时 AI、RAG 和工具调用（Lec-5 p11～42）

### 8.1 模型输出需要 Java 再检查

```java
enum Risk { LOW, MEDIUM, HIGH }

class DraftCheck {
    static void validate(double average, Risk risk, boolean citedIdWasSent) {
        if (average < 60 && risk == Risk.LOW)
            throw new IllegalArgumentException("风险与真实成绩不符");
        if (!citedIdWasSent)
            throw new IllegalArgumentException("引用了未提供的资料");
    }
}
```

模型返回的 JSON 即使语法正确，也可能把平均分 50 的学生说成低风险，或引用根本没给它的课件片段。课程 `FeedbackValidator.java` 分三层查：JSON 是否能解析、字段和类型是否符合约定、内容是否符合 GradeBook 事实与已提供来源。通过后仍是 `REVIEW_REQUIRED`，由教师审核。

### 8.2 RAG：先找材料，再请模型回答

```java
import java.util.List;

public class MiniRag {
    record Passage(String id, String file, int page, String text) { }

    public static void main(String[] args) {
        List<Passage> notes = List.of(
                new Passage("maps-1", "Lec-3.2.pdf", 15, "Map 存储键值对"),
                new Passage("junit-1", "Lec-3.4.pdf", 3, "JUnit 的 assertEquals 比较期望与实际"));
        String question = "Map";
        Passage hit = notes.stream()
                .filter(p -> p.text().contains(question))
                .findFirst().orElseThrow();
        String answer = "Map 存储键值对。来源：" + hit.file() + " 第 " + hit.page() + " 页";
        System.out.println(answer);
    }
}
```

这是可运行的**最小检索与引用例题**：它故意省略了真实模型调用，先让你看清“问题→找到片段→带来源回答”。切片时为每段保留来源和页码；大资料库还要建立索引。课件用关键词 BM25 抓准确术语，用向量相似度抓近义表达，再用 RRF 合并两个排名。Assignment A 的课程助教插件要求在引用课件时标明文档与页码；如果没找到相关材料，应明确说回答基于一般知识。对应实现入口是 `gradebook-ai/src/main/java/edu/example/gradebook/notes/HybridRetriever.java`。

### 8.3 工具调用不是模型直接执行代码

```java
import java.util.Set;

public class ToolGate {
    static final Set<String> ALLOWED = Set.of("searchNotes", "getClassAverage");

    static String dispatch(String name) {
        if (!ALLOWED.contains(name)) throw new IllegalArgumentException("越权工具: " + name);
        return switch (name) {
            case "searchNotes" -> "找到 maps-1";
            case "getClassAverage" -> "全班平均分 64.1";
            default -> throw new AssertionError();
        };
    }

    public static void main(String[] args) {
        String[] modelRequests = {"searchNotes", "getClassAverage", "searchNotes"};
        for (int round = 0; round < 3; round++) {
            System.out.println(dispatch(modelRequests[round]));
        }
        System.out.println("STEP_LIMIT：三轮后仍没有最终回答");
        // dispatch("setScore"); // 若取消注释，Java 会拒绝越权工具。
    }
}
```

这是可运行的**工具授权与轮数限制例题**：用固定字符串模拟模型连续三次请求工具。模型只能**提出**工具名和参数，Java 的 dispatcher 决定是否允许并真正调用；最多 3 轮避免无限循环。真实课程实现还会解析参数、把工具结果加进消息，并在后续请求中重发必要历史，因为 API 本身不记住之前的对话。对照 `FeedbackSession.java`、`ToolDispatcher.java` 和 `Tools.java`。

## 9. 用这些题检查是否真的掌握

1. 把 `StringPuzzle` 的第二个 `new String` 改成 `String b = a;`，两种比较分别如何变化？
2. 在 `PassingPuzzle.change` 中只保留 `p = new int[]{7,8};`，调用方数组会变吗？
3. 给 `PolymorphismPuzzle` 加一个 `Triangle`，原来的循环需要改吗？为什么？
4. 把 `List<? extends Number>` 改成 `List<Number>` 后，传 `List<Integer>` 为什么编译失败？
5. `GradeRules.isPassing` 写成 `> 60`，哪一项测试会失败？
6. RAG 检索到 `junit-1`，但本次只给模型 `maps-1`，模型引用 `junit-1` 时为什么必须拒绝？

能独立解释这六题，再读课程的大项目代码会顺畅很多。
