# Java 课程示例：从读懂代码到自己修改

这套示例对应上一级目录中的 7 份 PDF 课件，按 Lec-0、Lec-1、Lec-2、Lec-3.1~3.4 的顺序学习。当前范围是课件中已有的 Java 核心知识；Lec-0 课程计划中的 Spring、Servlet、数据库等后续主题不在本套示例范围内。

每个入口文件开头写有对应课件页码、学习目标或观察点，以及一个可动手修改的小练习。建议每次只读一个示例：**先预测输出 → 运行核对 → 修改一处 → 解释变化**。注释中标出的错误代码默认不执行，需要体验编译错误时再自行取消注释。

## 运行准备

- 使用 **JDK 17 或更高版本**，不需要开启预览特性；本机有 JDK 21。
- 源码全部为 UTF-8。命令行编译时使用 `javac -encoding UTF-8`。
- 文件名使用英文，类名与文件名对应；教学说明使用中文。
- 普通示例没有第三方依赖。JUnit 示例附带测试运行器，下载完成后可以离线运行。
- `Point.java`、`Circle.java`、`Counter.java` 是供其他代码使用的类，不含 `main`；`CounterTest.java` 由 JUnit 启动。

在 PowerShell 中一次运行全部示例：

```powershell
cd 'D:\大三上\课程文件\java\课程示例'
powershell -NoProfile -ExecutionPolicy Bypass -File .\run-all.ps1
```

这里的执行策略参数只作用于启动的这次 PowerShell 进程。脚本会把编译结果放入 `.build` 文件夹，并在编译或执行失败时停止；不会修改原 PDF。

只运行一个简单示例：

```powershell
cd 'D:\大三上\课程文件\java\课程示例\01_fundamentals'
javac -encoding UTF-8 --release 17 VariablesAndOperators.java
java VariablesAndOperators
```

圆的示例涉及三个文件，应一起编译：

```powershell
cd 'D:\大三上\课程文件\java\课程示例\02_oop'
javac -encoding UTF-8 --release 17 Point.java Circle.java CirclePractice.java
java CirclePractice
```

在 IntelliJ IDEA 中可把 `课程示例` 作为项目打开，选好 JDK，再使用入口类 `main` 左侧的运行按钮。若文件未被识别为源码，将对应章节目录标记为 Sources Root。所有普通示例采用默认包，以便逐章独立学习；实际项目通常使用有意义的包名。

## 学习顺序与课件映射

| 目录 / 文件 | 对应课件 | 重点观察与预期结果 |
| --- | --- | --- |
| `00_intro/HelloJava.java` | Lec-0；Lec-1 p6~8、17 | 类与 main、源码与字节码；打印“你好，Java！” |
| `01_fundamentals/VariablesAndOperators.java` | Lec-1 p9~16 | 8 种基本类型、字段默认值、短路；整数除法得 2，浮点除法得 2.5 |
| `01_fundamentals/ControlFlow.java` | Lec-1 p18~19 | if、switch、三种循环、break/continue/return；1~5 的和为 15 |
| `01_fundamentals/ArraysAndArrayList.java` | Lec-1 p20~24 | 数组共享与复制、排序、二维浅复制、列表增删改查 |
| `01_fundamentals/NumbersAndCharacters.java` | Lec-1 p25~30 | 包装类、装箱拆箱、格式化、Math 与 Character |
| `01_fundamentals/StringsAndMethods.java` | Lec-1 p31~34；Lec-2 p4~5 | String 不可变、equals、StringBuilder、重载、可变参数；求和为 60 |
| `02_oop/ClassesAndObjects.java` | Lec-2 p2~11 | 封装、构造器链、this、static/final；学生总数为 2 |
| `02_oop/PassByValue.java` | Lec-2 p5 | 值传递；整数仍为 10，数组元素变成 99，重赋形参不换掉原数组 |
| `02_oop/Point.java`、`Circle.java`、`CirclePractice.java` | Lec-2 p12 Practice 1 | 组合、访问器、generate/max/sort；四个圆按面积递增 |
| `02_oop/NestedClassesAndEnums.java` | Lec-2 p13~17、31 | 静态嵌套类、内部类、局部类、匿名类、枚举 |
| `02_oop/IntStackDemo.java` | Lec-2 p18 Practice 2 | 栈与内部迭代器；先弹出 30，再遍历 20、10 |
| `02_oop/ShapePractice.java` | Lec-2 p19~32；Practice 3 | 五种图形、继承、super、抽象类、接口、默认方法、多态与比较 |
| `03_exceptions/ExceptionBasics.java` | Lec-3.1 p2~8 | 异常分类、捕获顺序、finally、自定义受检异常、throw/throws |
| `03_exceptions/ResourcesAndChainedExceptions.java` | Lec-3.1 p6~10；补充自动关闭资源 | 临时文件、try-with-resources、多异常捕获、cause；根因为 NumberFormatException |
| `04_generics_collections/GenericsDemo.java` | Lec-3.2 p3~12 | 泛型类/方法、边界、? extends / ? super / ?、不协变、擦除 |
| `04_generics_collections/CollectionsDemo.java` | Lec-3.2 p13~16 | List/Set/Map/Queue、词频、排序、Iterator.remove；java 出现 2 次 |
| `05_modern_annotations_reflection/LambdaAndStreams.java` | Lec-3.3 p2~4 | Predicate、Lambda、方法引用、流的惰性与终止；得到 [CHEN, WANG] |
| `05_modern_annotations_reflection/AnnotationsAndReflection.java` | Lec-3.3 p5~15 | 运行期注解、Class/Field/Method、动态创建和调用 |
| `06_junit/src/main/java/Counter.java` | Lec-3.4 p2 | 被测试的计数器：初值、加一、重置、参数校验 |
| `06_junit/src/test/java/CounterTest.java` | Lec-3.4 p3~7 | Test、BeforeEach/AfterEach、断言、异常、参数化；共 8 个测试用例 |

本套共 22 个 `.java` 文件，其中 18 个普通程序入口、3 个配套类，以及 1 个 JUnit 测试类。

## JUnit 的两种运行方式

最直接的方式是使用已附带的 JUnit 运行器：

```powershell
cd 'D:\大三上\课程文件\java\课程示例\06_junit'
powershell -NoProfile -ExecutionPolicy Bypass -File .\run-tests.ps1
```

应看到 `8 tests successful`、`0 tests failed`。参数化方法有 3 个输入，因此算作 3 个测试用例。测试失败时，先找失败方法和断言行，再比较 expected（期望）与 actual（实际）。可以临时把 increment 改成加二，运行观察失败，随后恢复。

若使用 Maven，在 IDEA 中打开 `06_junit/pom.xml`，等待依赖导入后运行 `CounterTest`；或在已安装 Maven 的环境中执行 `mvn test`。附带运行器的方式无需 Maven；Maven 首次导入插件与依赖通常需要网络。

版本固定为 **JUnit Jupiter 5.11.4 / JUnit Platform 1.11.4**。运行器来自 [Maven Central](https://repo.maven.apache.org/maven2/org/junit/platform/junit-platform-console-standalone/1.11.4/junit-platform-console-standalone-1.11.4.jar)，保存在 `06_junit/lib`；运行脚本会校验其 SHA-256。测试写法和控制台启动方式可查阅 [JUnit 5.11.4 官方指南](https://docs.junit.org/5.11.4/user-guide/)。

## 阅读时重点区分

| 容易混淆的概念 | 理解要点 |
| --- | --- |
| 赋值与复制 | 数组变量保存引用；赋值不会自动复制数组内容，二维浅复制还会共享内层数组 |
| 值传递与对象修改 | Java 复制参数的值；引用值的副本仍可访问同一个对象 |
| `==` 与 `equals` | 引用类型的 `==` 比对象身份；String 的 equals 比文本内容 |
| 重载与重写 | 重载看方法名与参数；重写让子类提供继承方法的新实现 |
| 实例成员与 static | 实例成员属于对象；static 属于类，通过类名使用 |
| 数组与 List | 数组长度固定；ArrayList 可增长；length 是字段，size() 是方法 |
| throw 与 throws | throw 抛出一个异常对象；throws 在方法声明中说明可能抛出的异常 |
| 泛型与继承 | `List<Integer>` 不能直接赋给 `List<Number>`，读写需求用合适通配符表达 |
| 注解与执行逻辑 | 注解是元数据；编译器、框架或程序主动解释它才有具体效果 |
| 普通 main 与 JUnit | main 程序由 java 启动；测试方法由 JUnit 引擎发现和执行 |

## 课件的版本背景

示例以 Java 17 的稳定语法为基线。课件中的“内部类不能声明 static 成员”是旧版 Java 的限制，Java 16 起已经放宽，参见 [Java 17 语言规范 §8.1.3](https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.3)。不要使用 `finalize()` 编写资源清理逻辑，也不要依赖 `System.gc()` 保证回收；文件等资源使用 try-with-resources。数组复制中 `System.arraycopy` 属于 System 类，`Arrays.copyOf` 与 `Arrays.copyOfRange` 属于 Arrays 工具类。

## 验证记录

2026-10-17：在本机 JDK 21 与 JDK 17 环境中完成编译及运行检查。18 个 main 程序执行成功，8 个 JUnit 测试全部通过；另核对了 20 项关键输出和中文 UTF-8 输出。最近一次完整运行输出保存在 `.build/verification.txt`，再次运行示例会更新编译产物，但不会自动重写该验证记录。

## 常见运行问题

- 找不到 `javac`：确认安装的是 JDK，并把它的 bin 目录加入 PATH。
- 中文显示异常：确认源码与终端使用 UTF-8；PowerShell 中可先执行 `chcp 65001` 后再运行单文件示例。
- 找不到主类：先进入对应章节目录，再编译并按类名运行；批量脚本已设置好编译输出目录与类路径。
- 单独运行 `Point`、`Circle` 或 `CounterTest` 提示缺少 main：它们的运行方式见上文，并非每个类都需要 main。
- 找不到 JUnit 的包：使用 `run-tests.ps1`，或通过 `06_junit/pom.xml` 导入依赖；不能直接对测试源码执行不带类路径的 javac。
