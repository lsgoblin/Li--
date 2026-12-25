# Spring 框架学习笔记

> Spring 用**容器**替你创建和组装对象（IoC / DI），用**代理**替你统一处理公共逻辑（AOP），用 **Spring MVC** 把 HTTP 请求接进来，最后用 **Spring Boot** 把这些自动装好。
>
> 阅读顺序：先看第一章的全景图和三条主线，再按「容器 → Web → 切面 → 工程化」推进。

## 目录

| 章节 | 内容 | 关键问题 |
| --- | --- | --- |
| 一 | Spring 全景 | Spring 是什么、生态怎么分、和 Boot 什么关系 |
| 二 | IoC 控制反转 | 对象由谁管理 |
| 三 | DI 依赖注入 | 对象之间如何建立依赖 |
| 四 | Bean 对象管理 | 容器里的对象长什么样、怎么注册、活多久 |
| 五 | Spring MVC | 一个 HTTP 请求怎么被处理 |
| 六 | 接口开发 | 参数怎么收、返回值怎么给 |
| 七 | CORS 跨域 | 浏览器为什么拦、后端怎么放行 |
| 八 | AOP 面向切面 | 公共逻辑怎么抽出来统一增强 |
| 九 | 常用工具类 | 少写重复代码 |
| 十 | Spring Boot 项目结构 | 一个工程长什么样、怎么启动 |
| 十一 | 常用注解汇总 | 按分类速查 |
| 十二 | 核心知识总结 | 一张图串起来 + 自测 |

---

## 一、Spring 全景

### 1.1 什么是 Spring

Spring 是一个用于 Java 企业级应用开发的轻量级框架，主要用于管理对象、组织业务逻辑、降低模块之间的耦合，并提供 Web 开发、事务管理、安全控制等功能。

Spring 的核心思想：

| 思想 | 全称 | 一句话解释 |
| --- | --- | --- |
| IoC | Inversion of Control | 对象的创建与管理权，从代码交给容器 |
| DI | Dependency Injection | 容器把依赖对象主动送进需要它的对象里 |
| AOP | Aspect-Oriented Programming | 把日志、事务这类横切逻辑从业务代码里抽出来统一织入 |

三者的关系不是并列：**IoC 是设计思想，DI 是落地手段，AOP 是另一条正交的增强手段**。前两个解决「对象怎么来」，第三个解决「公共逻辑往哪放」。

### 1.2 Spring 生态体系

```mermaid
flowchart TD
    Core["Spring Framework<br/>基础框架：IoC · DI · AOP"]
    Core --> Boot["Spring Boot<br/>简化配置、启动与部署"]
    Core --> MVC["Spring MVC<br/>Web 应用与 HTTP 接口"]
    Core --> Data["Spring Data<br/>简化数据库访问"]
    Core --> Sec["Spring Security<br/>身份认证与权限管理"]
    Core --> Cloud["Spring Cloud<br/>微服务与分布式系统"]
    Core --> Int["Spring Integration<br/>企业应用集成与消息传递"]
```

| 框架 | 主要用途 |
| --- | --- |
| Spring Framework | 基础框架，提供 IoC、DI、AOP 等核心功能 |
| Spring Boot | 简化项目配置、启动和部署 |
| Spring MVC | Web 应用与 HTTP 接口开发 |
| Spring Data | 简化数据库访问操作 |
| Spring Security | 身份认证与权限管理 |
| Spring Cloud | 微服务与分布式系统开发 |
| Spring Integration | 企业应用系统集成与消息传递 |

### 1.3 Spring 与 Spring Boot 的区别

Spring 是基础开发框架，Spring Boot 是建立在 Spring 基础上的快速开发方案。

| 对比项 | Spring | Spring Boot |
| --- | --- | --- |
| 配置方式 | 需要进行较多配置 | 自动配置 |
| 依赖管理 | 手动管理较多依赖 | Starter 集成依赖 |
| Web 服务器 | 可以自行配置 | 通常内嵌 Tomcat |
| 项目启动 | 根据应用类型配置 | 可以直接通过 main 方法启动 |
| 核心目的 | 提供开发基础设施 | 简化 Spring 开发流程 |

Spring Boot 的主要设计思想是 **Convention over Configuration（约定优于配置）**——按默认约定放代码、用默认约定命名，就能少写配置；需要覆盖时再显式声明。

### 1.4 三条主线：这篇笔记怎么串

```mermaid
flowchart LR
    A["容器层<br/>IoC：谁管理对象"] --> B["DI：依赖怎么给"]
    B --> C["Bean：被管理的对象<br/>注册 · 作用域 · 生命周期"]
    C --> D["Web 层<br/>Spring MVC 调度请求"]
    C --> E["增强层<br/>AOP 用代理套在 Bean 外面"]
    D --> F["Spring Boot<br/>自动配置把上面全部装起来"]
    E --> F
```

记住这条链：**Bean 是主角，IoC/DI 决定它怎么被造出来，MVC 决定请求怎么找到它，AOP 决定它的调用被谁拦截，Boot 决定这一切怎么被启动。**

---

## 二、IoC 控制反转

### 2.1 基本概念

IoC（Inversion of Control）是一种软件设计思想，将原本由程序自身负责的对象创建、组装和管理工作交给外部容器。

在 Spring 中，这个容器称为 **IoC Container（IoC 容器）**。

「反转」反的是控制权：以前是「我要用对象，我自己 new」，现在是「我需要对象，我声明一下，容器给我」。方向从「对象去找依赖」变成「容器把依赖推给对象」。

### 2.2 传统对象管理方式

```java
public class UserController {
    private UserService userService = new UserService();
}
```

传统方式存在以下问题：

- 对象之间存在直接依赖（编译期就绑死具体类）。
- 更换具体实现时需要修改代码。
- 模块之间耦合程度较高。
- 不利于单元测试与项目维护（测试时无法替换成 Mock 实现）。

### 2.3 IoC 对象管理方式

```java
@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
}
```

UserController 不再负责创建 UserService，而是由 Spring 容器创建并提供对象。

```mermaid
flowchart LR
    T["传统方式"] --> T1["UserController 自己 new UserService"]
    T1 --> T2["耦合：换实现要改代码<br/>难替换 · 难测试"]

    S["IoC 方式"] --> S1["容器创建 UserService<br/>再注入给 UserController"]
    S1 --> S2["解耦：换实现只改注解或配置<br/>易替换 · 易测试"]
```

### 2.4 IoC 的主要优势

- 降低模块之间的耦合程度。
- 统一管理对象及其生命周期。
- 提高代码的可维护性。
- 方便替换具体实现。
- 方便进行单元测试。

### 2.5 IoC 容器

Spring 提供两种主要的容器接口：

| 容器 | 作用 |
| --- | --- |
| BeanFactory | 提供基础的 Bean 管理功能，懒加载 |
| ApplicationContext | 在 BeanFactory 基础上提供事件、资源加载、国际化等功能，启动时预实例化单例 |

实际 Spring Boot 项目中通常使用 ApplicationContext。两者的关系是继承扩展：`ApplicationContext` 是 `BeanFactory` 的子接口，多了企业级能力。

---

## 三、DI 依赖注入

### 3.1 基本概念

DI（Dependency Injection）是实现 IoC 的主要方式。

当一个对象依赖其他对象时，由外部容器提供其所需要的依赖，而不是由该对象自行创建。

| 概念 | 含义 |
| --- | --- |
| IoC | 一种设计思想 |
| DI | 实现控制反转的一种方式 |
| IoC Container | 负责对象管理和依赖注入的容器 |

### 3.2 构造函数注入（推荐）

通过构造函数传入依赖对象。

```java
@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }
}
```

优点：

- 明确对象必须依赖哪些组件。
- 可以使用 `final` 修饰依赖，对象创建后不可被替换。
- 方便单元测试（直接传 Mock 对象即可，不需要容器）。
- 避免对象创建后缺少必要依赖（不会出现「半成品」对象）。

当类只有一个构造函数时，通常可以省略 `@Autowired`。

### 3.3 Setter 注入

通过 Setter 方法注入对象。

```java
@Service
public class UserService {

    private UserRepository repository;

    @Autowired
    public void setRepository(UserRepository repository) {
        this.repository = repository;
    }
}
```

适用于可选依赖等场景：可以先创建对象，之后再补依赖。

### 3.4 字段注入

直接通过注解注入成员变量。

```java
@Service
public class UserService {

    @Autowired
    private UserRepository repository;
}
```

代码简洁，但不利于脱离容器进行测试（字段是私有的，只能靠反射塞值），因此大型项目通常优先采用构造函数注入。

### 3.5 三种注入方式比较

| 注入方式 | 推荐程度 | 特点 | 适用场景 |
| --- | --- | --- | --- |
| 构造函数注入 | 高 | 依赖明确、方便测试、可 `final` | 必需依赖，绝大多数情况 |
| Setter 注入 | 中 | 适合可选依赖 | 可缺省、可后期替换的依赖 |
| 字段注入 | 低 | 简洁，但依赖不够显式 | 小 demo、临时脚本 |

### 3.6 基于接口的依赖注入

定义接口：

```java
public interface PaymentService {
    void pay(int amount);
}
```

实现接口：

```java
@Service
public class AlipayService implements PaymentService {

    @Override
    public void pay(int amount) {
        System.out.println("支付宝支付：" + amount);
    }
}
```

注入接口：

```java
@Service
public class OrderService {

    private final PaymentService paymentService;

    public OrderService(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    public void createOrder() {
        paymentService.pay(100);
    }
}
```

OrderService 依赖的是 PaymentService 接口，而不是具体实现类。

这种设计体现了：

- 面向接口编程。
- 依赖注入。
- 依赖倒置原则。
- 模块解耦。

### 3.7 多个实现怎么选

如果容器中存在多个 PaymentService 实现，直接注入会抛 `NoUniqueBeanDefinitionException`。此时用 `@Qualifier` 或 `@Primary` 指定注入对象。

```java
@Service
@Primary
public class AlipayService implements PaymentService { }

@Service
public class WechatPayService implements PaymentService { }

@Service
public class OrderService {

    private final PaymentService paymentService;

    // 方式一：@Primary 给默认实现，字段名/参数名匹配不上时用它
    // 方式二：@Qualifier 精确点名
    public OrderService(@Qualifier("wechatPayService") PaymentService paymentService) {
        this.paymentService = paymentService;
    }
}
```

```mermaid
flowchart TD
    Q["容器里有多个 PaymentService 实现"] --> P{"有没有 @Primary"}
    P -->|"有"| A["注入被 @Primary 标记的那个"]
    P -->|"没有"| QN{"有没有 @Qualifier"}
    QN -->|"有"| B["注入 @Qualifier 指定的那个"]
    QN -->|"没有"| C{"依赖的变量名是否等于 Bean 名"}
    C -->|"是"| D["按名字匹配注入"]
    C -->|"否"| E["抛 NoUniqueBeanDefinitionException"]
```

优先级：`@Qualifier` > `@Primary` > 按名称匹配。

---

## 四、Bean 对象管理

### 4.1 什么是 Bean

Bean 是由 Spring IoC 容器负责创建、配置和管理的对象。

并不是所有 Java 对象都是 Spring Bean，只有注册到 Spring 容器中的对象才属于 Spring Bean。

### 4.2 POJO、JavaBean 与 Spring Bean

| 概念 | 含义 |
| --- | --- |
| POJO | 普通 Java 对象，不继承特定类、不实现特定接口 |
| JavaBean | 遵循特定规范的 Java 类（无参构造 + 私有字段 + getter/setter） |
| Spring Bean | 由 Spring 容器管理的对象 |

三者的关系是逐层收窄：POJO 范围最大，JavaBean 是符合规范的 POJO，Spring Bean 是被容器接管的那部分（它可以是任意 Java 对象，不要求是 JavaBean）。

### 4.3 Bean 注册方式

```mermaid
flowchart LR
    R1["方式一：组件扫描<br/>@Component 及派生注解"] --> C["Spring 容器<br/>Bean 定义 → Bean 实例"]
    R2["方式二：配置类<br/>@Configuration + @Bean"] --> C
    R3["方式三：XML<br/>bean 标签"] --> C
```

**方式一：组件扫描**

```java
@Component
public class UserManager {
}
```

Spring 可以通过组件扫描发现该类并将其注册到容器。

常用组件注解（本质都是 `@Component`，只是语义更明确）：

| 注解 | 使用场景 |
| --- | --- |
| `@Component` | 通用组件 |
| `@Service` | 业务逻辑层 |
| `@Repository` | 数据访问层 |
| `@Controller` | Web 控制层 |
| `@RestController` | REST API 控制层 |

**方式二：配置类注册**

```java
@Configuration
public class AppConfig {

    @Bean
    public UserService userService() {
        return new UserService();
    }
}
```

`@Configuration` 表示配置类，`@Bean` 表示将方法返回的对象交给 Spring 容器管理。

该方式常用于注册第三方库对象或需要自定义创建过程的对象（比如自己 `new` 一个带参数的 `DataSource`）。

**方式三：XML 配置**

```xml
<bean id="userService"
      class="com.example.UserService"/>
```

属于传统 Spring 项目常用的配置方式，现在新项目基本不再使用，但读老项目代码时会遇到。

### 4.4 Bean 的作用域（Scope）

| 作用域 | 含义 |
| --- | --- |
| singleton | 每个容器中的每个 Bean 定义通常只有一个实例，默认方式 |
| prototype | 每次向容器获取该 Bean 时创建新实例 |
| request | 每个 HTTP 请求一个实例 |
| session | 每个 HTTP Session 一个实例 |
| application | 每个 ServletContext 一个实例 |
| websocket | 每个 WebSocket 会话一个实例 |

例如：

```java
@Component
@Scope("prototype")
public class UserManager {
}
```

需要注意，Spring 的 singleton 并不代表整个 JVM 中只有一个该类的对象（不同容器各有一份），也不意味着对象自动具有线程安全性——单例 Bean 如果有可变成员变量，多线程访问依然会出问题。

### 4.5 Bean 生命周期

```mermaid
flowchart TD
    S["读取 Bean 定义"] --> I["实例化<br/>调用构造方法"]
    I --> P["属性填充<br/>依赖注入"]
    P --> AW["Aware 回调<br/>BeanNameAware / BeanFactoryAware 等"]
    AW --> B1["BeanPostProcessor<br/>postProcessBeforeInitialization"]
    B1 --> INIT["初始化<br/>@PostConstruct → afterPropertiesSet → init-method"]
    INIT --> B2["BeanPostProcessor<br/>postProcessAfterInitialization<br/>AOP 代理在这一步生成"]
    B2 --> USE["Bean 就绪，可被使用"]
    USE --> DEST["容器关闭<br/>@PreDestroy → destroy → destroy-method"]
```

Bean 的简化生命周期，完整流程还包括 BeanPostProcessor 等扩展机制。

```java
@Component
public class UserManager {

    @PostConstruct
    public void init() {
        System.out.println("初始化");
    }

    @PreDestroy
    public void destroy() {
        System.out.println("销毁");
    }
}
```

Spring 会在相应生命周期阶段自动调用这些方法。prototype Bean 的销毁过程通常不由容器负责（容器只创建，不追踪回收），需要自己处理资源释放。

### 4.6 外部配置注入

在 `application.properties` 中定义：

```properties
app.name=ShoppingSystem
app.version=1.0
```

通过 `@Value` 获取：

```java
@Component
public class AppInfo {

    @Value("${app.name}")
    private String name;

    @Value("${app.version}")
    private String version;
}
```

配置项多了以后，更推荐用 `@ConfigurationProperties(prefix = "app")` 绑定到一个类上，避免满屏 `@Value`。

---

## 五、Spring MVC

### 5.1 什么是 Spring MVC

Spring MVC 是基于 Servlet API 构建的 Web 开发框架，主要用于接收 HTTP 请求、调用业务逻辑并返回 HTTP 响应。

### 5.2 MVC 架构

MVC（Model-View-Controller）是一种架构设计模式。

| 组成 | 职责 |
| --- | --- |
| Model（模型） | 管理业务数据和模型 |
| View（视图） | 负责数据展示 |
| Controller（控制器） | 接收请求并协调处理 |

### 5.3 Java 后端分层架构

实际 Spring 项目通常会进一步划分为 Controller、Service、Repository 等层。

```mermaid
flowchart TD
    CL["浏览器 / 前端 / App"] -->|"HTTP 请求"| C["Controller 层<br/>@RestController<br/>参数校验 · 组装响应"]
    C --> S["Service 层<br/>@Service<br/>业务规则 · 事务边界"]
    S --> R["Repository / Mapper 层<br/>@Repository · @Mapper<br/>数据访问"]
    R --> DB[("数据库")]
    C -.-> DTO["DTO / VO<br/>对外数据结构"]
    S -.-> ENT["Entity<br/>持久化对象"]
    ENT -.-> R
```

| 层级 | 职责 | 常用注解 |
| --- | --- | --- |
| Controller | HTTP 请求和响应 | `@RestController` |
| Service | 业务逻辑 | `@Service` |
| Repository | 数据访问 | `@Repository` |
| Mapper | SQL 映射 | `@Mapper`（MyBatis） |
| Entity | 实体对象 | `@Entity`（JPA） |
| DTO | 数据传输对象 | 无固定注解 |
| Configuration | 系统配置 | `@Configuration` |

依赖方向只能自上而下：Controller 依赖 Service，Service 依赖 Repository，反过来就是分层被打破了。

MVC 和后端分层架构不是同一个概念，但可以配合使用：MVC 讲的是「请求—模型—展示」怎么分工，分层讲的是「业务代码按职责切成几段」。

### 5.4 Spring MVC 核心组件

| 组件 | 主要作用 |
| --- | --- |
| DispatcherServlet | 统一接收并调度 HTTP 请求 |
| HandlerMapping | 查找请求对应的处理器 |
| HandlerAdapter | 适配并调用处理器 |
| Controller | 执行请求处理逻辑 |
| Model | 保存用于视图渲染的数据 |
| ModelAndView | 封装数据模型和视图信息 |
| ViewResolver | 根据视图名称查找对应视图 |
| View | 渲染页面 |
| HttpMessageConverter | 转换 HTTP 请求体和响应体 |

### 5.5 Spring MVC 请求处理流程

DispatcherServlet 采用 Front Controller（前端控制器）设计模式，将请求统一交给相关组件处理。

```mermaid
sequenceDiagram
    autonumber
    participant C as 客户端
    participant DS as DispatcherServlet
    participant HM as HandlerMapping
    participant HA as HandlerAdapter
    participant CT as Controller
    participant MC as HttpMessageConverter
    participant VR as ViewResolver

    C->>DS: GET /users/100
    DS->>HM: 查找能处理该请求的处理器
    HM-->>DS: 返回 HandlerExecutionChain
    DS->>HA: 请求适配执行
    HA->>CT: 调用 getUser(100)
    CT-->>HA: 返回 User 对象 / 视图名
    alt 返回数据（@RestController）
        HA->>MC: 序列化为 JSON
        MC-->>C: 200 + JSON 响应体
    else 返回视图名（@Controller）
        HA-->>DS: ModelAndView
        DS->>VR: 解析视图名
        VR-->>DS: 具体 View
        DS-->>C: 渲染后的 HTML
    end
```

流程拆成七步：

1. 请求先到 `DispatcherServlet`（唯一入口）。
2. `HandlerMapping` 按 URL 找到对应的 Controller 方法。
3. `HandlerAdapter` 负责真正调用它（不同签名用不同适配器）。
4. Controller 执行业务、返回结果。
5. 返回数据：`HttpMessageConverter` 把对象写成 JSON；返回视图名：`ViewResolver` 找到模板。
6. 结果写回响应。
7. 全程由 `DispatcherServlet` 统一收尾。

一句话记：**所有请求先集中到 DispatcherServlet，再由它分派给三个角色——找谁处理（HandlerMapping）、怎么调用（HandlerAdapter）、怎么返回（ViewResolver / HttpMessageConverter）。**

---

## 六、Spring MVC 接口开发

### 6.1 Controller 与 RestController

```java
@Controller
public class PageController {

    @GetMapping("/home")
    public String home() {
        return "index";
    }
}
```

通常返回视图名称，由视图解析器处理（`"index"` 会去找 `templates/index.html`）。

```java
@RestController
public class ApiController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }
}
```

直接将返回值写入 HTTP 响应体（浏览器看到的是一段纯文本，而不是页面）。

`@RestController` 相当于：

```java
@Controller
@ResponseBody
```

| 对比项 | Controller | RestController |
| --- | --- | --- |
| 常见返回内容 | HTML 视图 | JSON、文本等数据 |
| 典型应用 | 服务端页面渲染 | 前后端分离 |
| ResponseBody | 按需添加 | 默认包含 |

### 6.2 HTTP 请求映射

| 注解 | HTTP 方法 | 常见用途 |
| --- | --- | --- |
| `@RequestMapping` | 通用 | 定义请求映射 |
| `@GetMapping` | GET | 查询资源 |
| `@PostMapping` | POST | 创建资源 |
| `@PutMapping` | PUT | 整体更新资源 |
| `@PatchMapping` | PATCH | 部分更新资源 |
| `@DeleteMapping` | DELETE | 删除资源 |

```java
@RestController
@RequestMapping("/users")
public class UserController {

    @GetMapping
    public String getUsers() {
        return "查询用户";
    }

    @PostMapping
    public String createUser() {
        return "创建用户";
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable int id) {
        return "删除用户：" + id;
    }
}
```

类上的 `@RequestMapping` 定前缀，方法上的注解定具体路径和方法，两者会拼接。

### 6.3 请求参数接收

HTTP 请求的每个部位，都有对应的注解去接：

```mermaid
flowchart LR
    R["一个 HTTP 请求"] --> L["请求行<br/>路径 /users/100<br/>查询串 name=Tom"]
    R --> H["请求头<br/>Authorization 等"]
    R --> B["请求体<br/>JSON"]
    R --> K["Cookie"]

    L --> PV["@PathVariable<br/>取路径中的 100"]
    L --> RP["@RequestParam<br/>取查询串 name=Tom"]
    H --> RH["@RequestHeader"]
    K --> CV["@CookieValue"]
    B --> RB["@RequestBody<br/>JSON 反序列化为 Java 对象"]
    L --> MA["@ModelAttribute<br/>表单参数绑定到对象"]
```

**@RequestParam：获取查询参数**

```java
@GetMapping("/search")
public String search(@RequestParam String name) {
    return name;
}
```

请求示例：

```text
GET /search?name=Tom
```

**@PathVariable：获取路径参数**

```java
@GetMapping("/users/{id}")
public int getUser(@PathVariable int id) {
    return id;
}
```

请求示例：

```text
GET /users/100
```

**@RequestBody：获取请求体**

```java
@PostMapping("/users")
public User createUser(@RequestBody User user) {
    return user;
}
```

请求示例：

```text
POST /users
Content-Type: application/json

{
    "name": "Tom",
    "age": 20
}
```

Spring 可以通过 HttpMessageConverter 将 JSON 转换为 Java 对象。

**其他参数注解**

| 注解 | 作用 |
| --- | --- |
| `@RequestHeader` | 获取 HTTP 请求头 |
| `@CookieValue` | 获取 Cookie 数据 |
| `@RequestParam` | 获取查询参数或表单参数 |
| `@PathVariable` | 获取 URL 路径变量 |
| `@RequestBody` | 获取 HTTP 请求体 |
| `@ModelAttribute` | 将请求参数绑定到模型对象 |

记忆要点：**路径里的用 `@PathVariable`，问号后面的用 `@RequestParam`，请求体里的用 `@RequestBody`**。三者混用的典型错误是 POST 一个 JSON 却用 `@RequestParam` 去接，结果拿到 null。

### 6.4 请求返回值

Spring MVC 支持多种返回类型。

| 返回类型 | 用途 |
| --- | --- |
| String | 视图名称（`@Controller`）或文本数据（`@RestController`） |
| Java Object | 可序列化为 JSON 等响应数据 |
| Model | 传递视图数据 |
| ModelMap | 使用类似 Map 的方式传递模型数据 |
| ModelAndView | 同时传递模型数据和视图名称 |
| ResponseEntity | 自定义 HTTP 状态码、响应头和响应体 |
| void | 无显式返回值，具体处理取决于方法配置 |

### 6.5 ResponseEntity

ResponseEntity 用于完整控制 HTTP 响应。

```java
@GetMapping("/users/{id}")
public ResponseEntity<User> getUser(@PathVariable int id) {

    User user = userService.findById(id);

    if (user == null) {
        return ResponseEntity.notFound().build();
    }

    return ResponseEntity.ok(user);
}
```

什么时候用它：需要**按业务结果返回不同状态码**时（比如查不到就 404），而不是所有接口一律 200。

### 6.6 常用 HTTP 状态码

| 状态码 | 含义 |
| --- | --- |
| 200 | 请求成功 |
| 201 | 资源创建成功 |
| 204 | 请求成功，无响应体 |
| 400 | 请求参数错误 |
| 401 | 未通过身份认证 |
| 403 | 无访问权限 |
| 404 | 资源不存在 |
| 409 | 资源状态冲突 |
| 500 | 服务器内部错误 |

区分 401 和 403：401 是「你是谁我不知道」（未认证），403 是「我知道你是谁，但你没权限」（已认证、无授权）。

---

## 七、CORS 跨域资源共享

### 7.1 同源策略

浏览器通过 Same-Origin Policy（同源策略）限制不同来源之间的资源访问。

判断是否同源，需要同时比较三项：

- Protocol（协议）。
- Host（主机）。
- Port（端口）。

```mermaid
flowchart TD
    A["拿到两个 URL"] --> P{"协议相同？"}
    P -->|"否"| X["跨域"]
    P -->|"是"| H{"主机相同？"}
    H -->|"否"| X
    H -->|"是"| O{"端口相同？"}
    O -->|"否"| X
    O -->|"是"| Y["同源，不受限制"]
```

例如：

| 前端地址 | 后端地址 | 是否同源 |
| --- | --- | --- |
| `http://localhost:3000` | `http://localhost:3000` | 是 |
| `http://localhost:3000` | `http://localhost:8080` | 否（端口不同） |
| `https://example.com` | `http://example.com` | 否（协议不同） |
| `https://a.com` | `https://b.com` | 否（主机不同） |

注意：`localhost` 和 `127.0.0.1` 也算不同主机。

### 7.2 什么是 CORS

CORS（Cross-Origin Resource Sharing）是一种基于 HTTP 响应头的跨域资源共享机制，允许服务器声明哪些外部来源可以访问其资源。

关键点：**同源策略是浏览器的限制，不是服务器的限制**。所以解法是让服务器在响应头里明确表态放行，而不是去改浏览器。

### 7.3 局部跨域配置

```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class UserController {

    @GetMapping("/users")
    public String getUsers() {
        return "users";
    }
}
```

### 7.4 全局跨域配置

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {

        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods(
                    "GET", "POST", "PUT", "DELETE"
                )
                .allowedHeaders("*");
    }
}
```

生产环境中应根据实际需求限制允许的来源、请求方法和请求头，不要图省事写 `*`。

### 7.5 预检请求

不是所有跨域请求都会先问一句。简单请求（GET/POST 表单、无自定义头）直接发；带 `Content-Type: application/json`、自定义头或 PUT/DELETE 的，浏览器会先发一个 `OPTIONS` 预检。

```mermaid
sequenceDiagram
    autonumber
    participant B as 浏览器（前端）
    participant S as 后端（API）

    Note over B,S: 非简单请求，先发预检
    B->>S: OPTIONS /api/users<br/>Origin: http://localhost:3000<br/>Access-Control-Request-Method: POST
    S-->>B: 204 No Content<br/>Access-Control-Allow-Origin: http://localhost:3000<br/>Access-Control-Allow-Methods: GET, POST
    alt 预检通过
        B->>S: POST /api/users 真实请求
        S-->>B: 201 + Access-Control-Allow-Origin
    else 预检未通过
        B--xS: 浏览器拦截，真实请求不会发出
    end
```

排查跨域问题时记住：**F12 里报错的如果是 OPTIONS 请求，说明卡在预检，去检查 `allowedMethods` 和 `allowedHeaders`，而不是检查你的 POST 接口逻辑。**

### 7.6 三点注意

- CORS 不等于身份认证，也不能代替后端权限检查——放行跨域只是允许浏览器发请求，不代表这个请求可以操作数据。
- 跨域配置在网关、Nginx、Spring 三处重复配置时，会出现响应头重复（`Access-Control-Allow-Origin` 出现两次），浏览器同样会报错。
- 前后端分离开发时的跨域，也可以在开发环境用代理（Vite / webpack devServer proxy）绕开，生产环境同域部署则不需要 CORS。

---

## 八、AOP 面向切面编程

### 8.1 什么是 AOP

AOP（Aspect-Oriented Programming）是一种编程思想，用于将分散在多个业务模块中的公共逻辑提取出来，实现统一管理。

这些跨越多个模块的公共逻辑称为 Cross-cutting Concerns（横切关注点）。

常见应用场景：

- 日志记录。
- 性能监控。
- 权限检查。
- 事务管理。
- 参数校验。
- 异常监控。

### 8.2 为什么需要 AOP

传统业务代码：

```java
public void createOrder() {
    checkPermission();
    recordLog();

    // 创建订单的业务逻辑
}

public void deleteOrder() {
    checkPermission();
    recordLog();

    // 删除订单的业务逻辑
}
```

存在大量重复的非业务代码。使用 AOP 后，可以将权限检查、日志记录等功能独立出来，一个切面可以同时作用于多个业务模块。

判断标准很简单：**这段代码是否和业务语义无关、且每个方法都要写一遍？** 是的话就该抽成切面。

### 8.3 AOP 核心概念

```mermaid
flowchart LR
    ASP["Aspect 切面<br/>封装横切关注点"] --> PC["Pointcut 切点<br/>筛选哪些连接点要被增强"]
    JP["JoinPoint 连接点<br/>可被增强的执行位置<br/>Spring 中主要是方法执行"] --> PC
    PC --> AD["Advice 通知<br/>真正执行的增强逻辑"]
    AD -->|"Weaving 织入"| PX["Proxy 代理对象<br/>增强后的样子"]
    TG["Target 目标对象<br/>原始业务对象"] --> PX
    PX --> CALL["调用方拿到的其实是代理"]
```

| 概念 | 中文名称 | 作用 |
| --- | --- | --- |
| Aspect | 切面 | 封装横切关注点 |
| Join Point | 连接点 | 可以被增强的执行位置，在 Spring AOP 中主要是方法执行 |
| Pointcut | 切点 | 筛选需要增强的连接点 |
| Advice | 通知 | 实际执行的增强逻辑 |
| Target | 目标对象 | 被增强的业务对象 |
| Proxy | 代理对象 | 对目标对象进行增强后的代理 |
| Weaving | 织入 | 将切面应用于目标对象的过程 |

用一句话串起来：**切面里写着通知，切点决定通知贴到哪些连接点上，织入后生成代理对象，调用方调的是代理，目标对象在中间被执行。**

### 8.4 Advice 通知类型

| 注解 | 类型 | 执行时机 |
| --- | --- | --- |
| `@Before` | 前置通知 | 方法执行之前 |
| `@After` | 后置通知 | 方法结束之后（无论成功失败） |
| `@AfterReturning` | 返回通知 | 方法正常返回之后 |
| `@AfterThrowing` | 异常通知 | 方法抛出异常之后 |
| `@Around` | 环绕通知 | 方法执行前后，能控制是否执行 |

通知执行条件的简化示意，实际执行顺序还受切面优先级（`@Order`）等因素影响。

```mermaid
sequenceDiagram
    autonumber
    participant Caller as 调用方
    participant Proxy as 代理对象
    participant Asp as 切面通知
    participant Target as 目标方法

    Caller->>Proxy: 调用业务方法
    Proxy->>Asp: @Around 前半段
    Proxy->>Asp: @Before
    Proxy->>Target: 执行目标方法
    alt 正常返回
        Target-->>Proxy: 返回值
        Proxy->>Asp: @AfterReturning
    else 抛出异常
        Target-->>Proxy: 异常
        Proxy->>Asp: @AfterThrowing
    end
    Proxy->>Asp: @After（成功失败都执行）
    Proxy->>Asp: @Around 后半段
    Proxy-->>Caller: 返回结果 / 继续抛出
```

顺序记法：**Before → 目标方法 → (AfterReturning | AfterThrowing) → After**，Around 包在最外层。

### 8.5 AOP 日志记录示例

```java
@Aspect
@Component
public class LogAspect {

    @Before("execution(* com.example.service.*.*(..))")
    public void before() {
        System.out.println("开始执行方法");
    }

    @After("execution(* com.example.service.*.*(..))")
    public void after() {
        System.out.println("方法执行结束");
    }
}
```

其中：

| 内容 | 含义 |
| --- | --- |
| `@Aspect` | 声明切面 |
| `@Component` | 将切面注册到 Spring 容器 |
| `@Before` | 声明前置通知 |
| `execution(...)` | 定义切点表达式 |

注意 `@Aspect` 只声明「这是一个切面」，不负责注册；忘了 `@Component` 就会出现「切面写了但不生效」。

### 8.6 Pointcut 切点表达式

```text
execution(* com.example.service.*.*(..))
```

表达式组成：

| 部分 | 含义 |
| --- | --- |
| 第一个 `*` | 任意返回值类型 |
| `com.example.service` | 指定包名 |
| 第二个 `*` | 包下任意类 |
| 第三个 `*` | 任意方法 |
| `(..)` | 任意数量和类型的参数 |

可以使用 `@Pointcut` 提取公共切点表达式。

```java
@Aspect
@Component
public class LogAspect {

    @Pointcut("execution(* com.example.service.*.*(..))")
    public void serviceMethods() {}

    @Before("serviceMethods()")
    public void before() {
        System.out.println("执行前");
    }
}
```

切点表达式可读性差、又容易写错（多一个 `.` 就匹配不上），所以建议统一在 `@Pointcut` 方法里定义一次，各处引用。

### 8.7 Around 环绕通知

环绕通知可以控制目标方法是否执行，并在方法执行前后添加额外操作。

例如统计方法执行时间：

```java
@Aspect
@Component
public class PerformanceAspect {

    @Around("execution(* com.example.service.*.*(..))")
    public Object monitor(ProceedingJoinPoint joinPoint)
            throws Throwable {

        long start = System.nanoTime();

        try {
            return joinPoint.proceed();
        } finally {
            long end = System.nanoTime();

            System.out.println(
                "执行耗时：" + (end - start) / 1_000_000
                + "ms"
            );
        }
    }
}
```

`joinPoint.proceed()` 表示继续执行目标方法。如果不调用该方法，原有业务方法通常不会继续执行——所以环绕通知也是实现「权限不足直接拦掉」的手段。

另外注意：环绕通知必须返回 `proceed()` 的结果，否则调用方拿到的是 null。

### 8.8 AOP 底层实现原理

Spring AOP 主要通过动态代理实现，使用的是 Proxy Pattern（代理模式）。

```mermaid
flowchart TD
    T["目标对象"] --> Q{"是否实现了接口"}
    Q -->|"实现了接口（Spring 默认优先）"| J["JDK Dynamic Proxy<br/>基于接口生成代理对象"]
    Q -->|"没有接口"| G["CGLIB<br/>基于继承生成目标类的代理子类"]
    J --> P["代理对象 Proxy"]
    G --> P
    P --> OK["外部调用：经过代理 → 增强生效"]
    P --> NO["类内部 this.方法() 自调用<br/>不经过代理 → 增强失效"]
```

| 方式 | 实现原理 | 限制 |
| --- | --- | --- |
| JDK Dynamic Proxy | 基于接口生成代理对象 | 目标类必须实现接口 |
| CGLIB | 基于继承生成目标类的代理子类 | 不能代理 `final` 类和 `final` 方法 |

由于 Spring AOP 基于代理机制，同一个对象内部直接调用自身方法时，可能绕过代理，导致对应的 AOP 增强不生效。

这就是常说的「AOP 自调用失效」：

```java
@Service
public class OrderService {

    public void create() {
        this.check();   // 走的是原始对象，不经过代理 → @Transactional / 日志都不生效
    }

    @Transactional
    public void check() { }
}
```

解法有三种：把 `check()` 移到另一个 Bean 里调用、注入自身代理（`AopContext.currentProxy()`，需开启 `exposeProxy`）、或者用 `@Transactional` 时直接调整方法拆分，让事务方法成为外部调用的入口。

### 8.9 常见坑

| 现象 | 原因 |
| --- | --- |
| 切面完全没生效 | 切面类没加 `@Component`，没进容器 |
| 切点匹配不到 | 包名写错、方法不是 public、代理方式与切点不匹配 |
| 同一个类里调用不走增强 | 自调用绕过代理 |
| `@Transactional` 不生效 | 同上，或者是同类内部调用、异常被 catch 吞掉 |
| 代理类强转报错 | JDK 代理只能转成接口类型，要转实现类得改用 CGLIB |

---

## 九、Spring 常用工具类

| 工具类 | 主要用途 |
| --- | --- |
| StringUtils | 字符串处理（判空、判断空白） |
| CollectionUtils | 集合处理（判空、取交集） |
| BeanUtils | Bean 属性复制等操作 |
| ReflectionUtils | Java 反射操作 |
| NumberUtils | 数字转换与处理 |
| ResourceUtils | 资源文件处理 |
| PropertiesLoaderUtils | 加载 Properties 配置文件 |

例如：

```java
BeanUtils.copyProperties(user, userDTO);
```

将名称和类型兼容的属性从 user 复制到 userDTO。需要注意，这通常不是深拷贝——引用类型字段复制的是同一个引用，改一个会影响另一个；需要深拷贝时用序列化或手动逐字段赋值。

补充：`StringUtils` 和 `CollectionUtils` 在 Spring 和 Apache Commons 里各有一套，包名不同、判空语义略有差别（Spring 的 `StringUtils.hasText` 会把 `"  "` 判为 false），引错包是最常见的低级 bug。

---

## 十、Spring Boot 项目结构

一个典型的 Java 后端项目可以采用以下目录结构：

```text
src/main/java/com/example/
│
├── Application.java
│
├── controller/
│   └── UserController.java
│
├── service/
│   ├── UserService.java
│   └── impl/
│       └── UserServiceImpl.java
│
├── repository/
│   └── UserRepository.java
│
├── entity/
│   └── User.java
│
├── dto/
│   └── UserDTO.java
│
├── config/
│   └── WebConfig.java
│
├── aspect/
│   └── LogAspect.java
│
├── exception/
│   └── GlobalExceptionHandler.java
│
└── utils/
    └── DateUtils.java

src/main/resources/
├── application.yml
├── static/
└── templates/

pom.xml
```

几个约定：

- `Application.java` 放在包的最外层，因为它所在包就是默认扫描起点；放太深会导致扫不到其他包。
- `service/impl` 是「接口 + 实现」的常规拆法，配合 DI 面向接口编程。
- `static/` 放静态资源，`templates/` 放模板页面。

### 10.1 Spring Boot 启动类

```java
@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

`@SpringBootApplication` 主要组合了三个注解：

| 注解 | 作用 |
| --- | --- |
| `@SpringBootConfiguration` | 声明 Spring Boot 配置类 |
| `@EnableAutoConfiguration` | 开启自动配置 |
| `@ComponentScan` | 扫描并注册组件 |

所以「一个注解启动整个应用」并不神秘：它只是把配置类声明、自动配置、组件扫描三件事打包了。

### 10.2 Spring Boot 启动过程

```mermaid
flowchart TD
    A["执行 main 方法"] --> B["SpringApplication.run"]
    B --> C["创建 ApplicationContext"]
    C --> D["加载配置<br/>application.yml / 环境变量 / 命令行参数"]
    D --> E["组件扫描 + 自动配置<br/>注册 Bean 定义"]
    E --> F["实例化 Bean 并完成依赖注入<br/>执行生命周期回调"]
    F --> G["启动内嵌 Web 服务器<br/>Tomcat / Jetty / Undertow"]
    G --> H["发布就绪事件<br/>开始接收 HTTP 请求"]
```

简化启动流程：

```text
执行 main 方法
       ↓
创建 Spring ApplicationContext
       ↓
加载配置与扫描组件
       ↓
注册 Bean 定义
       ↓
创建 Bean 并完成依赖注入
       ↓
启动内嵌 Web 服务器
       ↓
应用开始接收 HTTP 请求
```

---

## 十一、Spring 常用注解汇总

| 分类 | 注解 | 作用 |
| --- | --- | --- |
| 容器管理 | `@Component` | 注册通用 Bean |
| 容器管理 | `@Service` | 注册业务组件 |
| 容器管理 | `@Repository` | 注册数据访问组件 |
| 依赖注入 | `@Autowired` | 自动注入依赖 |
| 依赖注入 | `@Qualifier` | 指定依赖对象 |
| 依赖注入 | `@Primary` | 指定优先注入对象 |
| 配置管理 | `@Configuration` | 声明配置类 |
| 配置管理 | `@Bean` | 手动注册 Bean |
| 配置管理 | `@Value` | 注入配置值 |
| 配置管理 | `@ConfigurationProperties` | 批量绑定配置前缀 |
| 生命周期 | `@Scope` | 指定 Bean 作用域 |
| 生命周期 | `@PostConstruct` | 初始化回调 |
| 生命周期 | `@PreDestroy` | 销毁回调 |
| Web 开发 | `@Controller` | 声明控制器 |
| Web 开发 | `@RestController` | 声明 REST 控制器 |
| Web 开发 | `@RequestMapping` | 定义请求映射 |
| Web 开发 | `@GetMapping` | GET 请求映射 |
| Web 开发 | `@PostMapping` | POST 请求映射 |
| Web 开发 | `@PutMapping` | PUT 请求映射 |
| Web 开发 | `@DeleteMapping` | DELETE 请求映射 |
| 参数处理 | `@RequestBody` | 接收请求体 |
| 参数处理 | `@RequestParam` | 接收请求参数 |
| 参数处理 | `@PathVariable` | 接收路径变量 |
| 参数处理 | `@RequestHeader` | 接收请求头 |
| 参数处理 | `@CookieValue` | 接收 Cookie |
| 响应处理 | `@ResponseBody` | 将返回值写入响应体 |
| 跨域处理 | `@CrossOrigin` | 配置跨域访问 |
| AOP | `@Aspect` | 声明切面 |
| AOP | `@Pointcut` | 定义切点 |
| AOP | `@Before` | 前置通知 |
| AOP | `@After` | 后置通知 |
| AOP | `@Around` | 环绕通知 |
| AOP | `@AfterReturning` | 返回通知 |
| AOP | `@AfterThrowing` | 异常通知 |

---

## 十二、核心知识总结

### 12.1 一张图串起来

```mermaid
flowchart LR
    A["IoC<br/>对象创建交给容器"] --> B["DI<br/>容器把依赖送进去"]
    B --> C["Bean<br/>容器里被管理的对象"]
    C --> D["Spring MVC<br/>请求进来找到 Bean"]
    C --> E["AOP<br/>在 Bean 外面套一层代理"]
    D --> F["Spring Boot<br/>自动配置把这一切装起来"]
    E --> F
```

### 12.2 六个问题自测

| 问题 | 答案 |
| --- | --- |
| IoC——对象由谁管理？ | 将对象创建和管理交给 Spring 容器 |
| DI——对象之间如何建立依赖？ | 通过容器自动提供所需要的依赖对象 |
| Bean——Spring 管理的对象是什么？ | 注册到 Spring 容器中的 Java 对象 |
| Spring MVC——HTTP 请求如何处理？ | 通过 DispatcherServlet 和相关组件处理请求 |
| AOP——如何减少重复的公共逻辑？ | 通过切面和代理机制实现统一功能增强 |
| Spring Boot——如何简化项目开发？ | 通过自动配置、Starter 和内嵌服务器简化开发部署 |

如果这六个问题能各用一句话讲清，并且能顺手画出一张请求流程图和一张 Bean 生命周期图，Spring 这条主线就算打通了。

---

## 附录 A：中英术语对照

| 中文 | English |
| --- | --- |
| 控制反转 | IoC（Inversion of Control） |
| 依赖注入 | DI（Dependency Injection） |
| 依赖倒置原则 | DIP（Dependency Inversion Principle） |
| 面向切面编程 | AOP（Aspect-Oriented Programming） |
| 横切关注点 | Cross-cutting Concern |
| 切面 | Aspect |
| 连接点 | Join Point |
| 切点 | Pointcut |
| 通知 | Advice |
| 目标对象 | Target |
| 代理对象 | Proxy |
| 织入 | Weaving |
| 代理模式 | Proxy Pattern |
| JDK 动态代理 | JDK Dynamic Proxy |
| CGLIB | Code Generation Library |
| Bean 定义 | Bean Definition |
| 作用域 | Scope |
| 单例 | Singleton |
| 原型 | Prototype |
| 前端控制器 | Front Controller |
| 视图解析器 | ViewResolver |
| 消息转换器 | HttpMessageConverter |
| 同源策略 | Same-Origin Policy |
| 跨域资源共享 | CORS（Cross-Origin Resource Sharing） |
| 预检请求 | Preflight Request |
| 约定优于配置 | Convention over Configuration |
| 自动配置 | Auto-configuration |
| 起步依赖 | Starter |
| 数据传输对象 | DTO（Data Transfer Object） |
| 实体 | Entity |
| 数据访问层 | Repository |
| 全局异常处理 | Global Exception Handler |

## 附录 B：易错点自检清单

写完一个 Spring 项目，过一遍这十二条。

**容器与注入**

1. 单例 Bean 里有可变成员变量吗？有就要考虑线程安全。
2. 依赖的是接口还是实现类？依赖实现类就没法替换。
3. 有没有用字段注入？能改构造函数注入就改。
4. 多个实现类时，`@Qualifier` / `@Primary` 指定了吗？
5. 单构造函数还写着 `@Autowired`？可以删掉。

**Bean**

6. prototype Bean 里有没有需要手动释放的资源？容器不管销毁。
7. `@PostConstruct` / `@PreDestroy` 里有没有可能抛异常的初始化逻辑？
8. 配置项是一个个 `@Value`，还是 `@ConfigurationProperties` 批量绑定？

**Web**

9. `@Controller` 返回字符串时，确认它是要视图名还是要响应体了吗？
10. POST 接口用 `@RequestBody` 接 JSON 了吗（而不是 `@RequestParam`）？
11. 查不到数据时返回 200 还是 404？状态码语义对吗？

**AOP 与跨域**

12. 切面生效了吗？有没有自调用绕过代理？跨域配置是否重复添加了响应头？

---

以上笔记按照独立的 Spring 知识体系组织，不依赖原课件的页码与讲解顺序，并补充了接口注入、动态代理、项目目录结构及 Spring Boot 启动机制等实际开发知识。
