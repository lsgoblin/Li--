# Java 后端知识表

对应路线：[JavaGuide · Java 后端学习路线（2026）](https://javaguide.cn/roadmap/java-roadmap.html#java-%E5%90%8E%E7%AB%AF%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF%E6%A6%82%E8%A7%88)　概览图：![alt text](image.png)

完成列：`☐` 未开始　`✅` 已完成　`△` 学过但讲不清（要回炉）

| # | 模块 | 学习内容 | 参考资料 | 完成 |
|---|---|---|---|---|
| 1 | Java 基础 | 基本数据类型、包装类、装箱拆箱、Integer 缓存 -128~127 | [基础·上](https://javaguide.cn/java/basis/java-basic-questions-01.html) | ☐ |
| 2 | Java 基础 | 类、对象、接口、抽象类、继承、多态、重载与重写 | [基础·上](https://javaguide.cn/java/basis/java-basic-questions-01.html) | ☐ |
| 3 | Java 基础 | final、static、访问权限、类初始化顺序 | [基础·上](https://javaguide.cn/java/basis/java-basic-questions-01.html) | ☐ |
| 4 | Java 基础 | 方法：值传递、可变参数、构造器 | [基础·上](https://javaguide.cn/java/basis/java-basic-questions-01.html) | ☐ |
| 5 | Java 基础 | String 不可变、常量池、intern、StringBuilder 与 StringBuffer | [基础·中](https://javaguide.cn/java/basis/java-basic-questions-02.html) | ☐ |
| 6 | Java 基础 | == 与 equals、hashCode 契约、浅拷贝与深拷贝 | [基础·中](https://javaguide.cn/java/basis/java-basic-questions-02.html) | ☐ |
| 7 | Java 基础 | 异常体系、受检与非受检、finally、try-with-resources、自定义异常 | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 8 | Java 基础 | 泛型擦除、通配符、PECS 原则 | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 9 | Java 基础 | 反射：Class 获取三种方式、创建对象、调用方法、性能 | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 10 | Java 基础 | 注解：元注解、自定义注解、反射读取 | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 11 | Java 基础 | SPI 机制与 ServiceLoader | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 12 | Java 基础 | 序列化：Serializable、serialVersionUID、transient | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 13 | Java 基础 | Lambda、函数式接口、方法引用、Stream、Optional、新日期 API | [基础·下](https://javaguide.cn/java/basis/java-basic-questions-03.html) | ☐ |
| 14 | Java 基础 | IO 与 NIO：字节流字符流、缓冲流、NIO 三件套、零拷贝 | 《Java 核心技术 卷 1》IO 章 | ☐ |
| 15 | 集合 | 体系：Collection 与 Map、List / Set / Queue | [集合·上](https://javaguide.cn/java/collection/java-collection-questions-01.html) | ☐ |
| 16 | 集合 | ArrayList 扩容 1.5 倍、fail-fast、与 LinkedList 对比 | [集合·上](https://javaguide.cn/java/collection/java-collection-questions-01.html) | ☐ |
| 17 | 集合 | LinkedList、ArrayDeque、PriorityQueue 的结构与适用场景 | [集合·上](https://javaguide.cn/java/collection/java-collection-questions-01.html) | ☐ |
| 18 | 集合 | HashSet、LinkedHashSet、TreeSet、Comparable 与 Comparator | [集合·上](https://javaguide.cn/java/collection/java-collection-questions-01.html) | ☐ |
| 19 | 集合 | HashMap：数组+链表+红黑树、hash 扰动、put 流程、扩容、树化 8 / 退化 6 / 最小 64、容量 2 的幂 | [集合·下](https://javaguide.cn/java/collection/java-collection-questions-02.html) | ☐ |
| 20 | 集合 | ConcurrentHashMap：1.7 分段锁、1.8 CAS + synchronized、size 统计 | [集合·下](https://javaguide.cn/java/collection/java-collection-questions-02.html) | ☐ |
| 21 | 集合 | CopyOnWriteArrayList、BlockingQueue 家族 | [集合·下](https://javaguide.cn/java/collection/java-collection-questions-02.html) | ☐ |
| 22 | 集合 | 遍历与删除：迭代器、fail-fast 与 fail-safe | [集合·上](https://javaguide.cn/java/collection/java-collection-questions-01.html) | ☐ |
| 23 | 集合 | 各实现的时间与空间复杂度、选型依据 | [集合·上](https://javaguide.cn/java/collection/java-collection-questions-01.html) | ☐ |
| 24 | 并发 | 进程与线程、线程 6 状态、创建方式 | [并发·上](https://javaguide.cn/java/concurrent/java-concurrent-questions-01.html) | ☐ |
| 25 | 并发 | 原子性、可见性、有序性、happens-before | [并发·上](https://javaguide.cn/java/concurrent/java-concurrent-questions-01.html) | ☐ |
| 26 | 并发 | synchronized：对象头 Mark Word、锁升级、锁消除与锁粗化 | [并发·中](https://javaguide.cn/java/concurrent/java-concurrent-questions-02.html) | ☐ |
| 27 | 并发 | volatile：可见性、禁止指令重排、不保证原子性 | [并发·中](https://javaguide.cn/java/concurrent/java-concurrent-questions-02.html) | ☐ |
| 28 | 并发 | CAS、ABA 问题、AtomicInteger、LongAdder | [并发·中](https://javaguide.cn/java/concurrent/java-concurrent-questions-02.html) | ☐ |
| 29 | 并发 | 乐观锁与悲观锁、公平与非公平、可重入、读写锁 | [并发·中](https://javaguide.cn/java/concurrent/java-concurrent-questions-02.html) | ☐ |
| 30 | 并发 | ReentrantLock、Condition、与 synchronized 的差异 | [并发·中](https://javaguide.cn/java/concurrent/java-concurrent-questions-02.html) | ☐ |
| 31 | 并发 | AQS：state + CLH 队列、独占与共享模式 | [并发·下](https://javaguide.cn/java/concurrent/java-concurrent-questions-03.html) | ☐ |
| 32 | 并发 | ThreadLocal 结构、内存泄漏、InheritableThreadLocal | [并发·下](https://javaguide.cn/java/concurrent/java-concurrent-questions-03.html) | ☐ |
| 33 | 并发 | 线程池：7 个参数、执行流程、4 种拒绝策略、队列选择、线程数设置、优雅关闭 | [线程池详解](https://javaguide.cn/java/concurrent/java-thread-pool-summary.html) | ☐ |
| 34 | 并发 | CompletableFuture 异步编排 | [并发·下](https://javaguide.cn/java/concurrent/java-concurrent-questions-03.html) | ☐ |
| 35 | 并发 | CountDownLatch、CyclicBarrier、Semaphore | [并发·下](https://javaguide.cn/java/concurrent/java-concurrent-questions-03.html) | ☐ |
| 36 | 并发 | 死锁四条件、jstack 排查、预防手段 | [并发·上](https://javaguide.cn/java/concurrent/java-concurrent-questions-01.html) | ☐ |
| 37 | 并发 | 虚拟线程：概念与适用场景 | [并发·下](https://javaguide.cn/java/concurrent/java-concurrent-questions-03.html) | ☐ |
| 38 | JVM | 内存区域：程序计数器、虚拟机栈、本地方法栈、堆、元空间、直接内存 | [内存区域](https://javaguide.cn/java/jvm/memory-area.html) | ☐ |
| 39 | JVM | 对象创建过程、内存布局、指针压缩、逃逸分析 | [内存区域](https://javaguide.cn/java/jvm/memory-area.html) | ☐ |
| 40 | JVM | 可达性分析、GC Roots、强软弱虚引用 | [垃圾回收](https://javaguide.cn/java/jvm/jvm-garbage-collection.html) | ☐ |
| 41 | JVM | 分代收集、Minor GC 与 Full GC 触发、对象晋升规则 | [垃圾回收](https://javaguide.cn/java/jvm/jvm-garbage-collection.html) | ☐ |
| 42 | JVM | 收集器：Serial、ParNew、Parallel、CMS、G1、ZGC | [垃圾回收](https://javaguide.cn/java/jvm/jvm-garbage-collection.html) | ☐ |
| 43 | JVM | 类文件结构与常量池 | [类文件结构](https://javaguide.cn/java/jvm/class-file-structure.html) | ☐ |
| 44 | JVM | 类加载五阶段、双亲委派、类加载器 | [类加载过程](https://javaguide.cn/java/jvm/class-loading-process.html)、[类加载器](https://javaguide.cn/java/jvm/classloader.html) | ☐ |
| 45 | JVM | 排查工具：jps、jstat、jmap、jstack、jcmd、arthas | [万字详解 JVM](Java与JVM-知乎文章/05-万字详解JVM，让你一文吃透.md) | ☐ |
| 46 | JVM | OOM 与 CPU 飙高的定位思路 | [JVM 面试那篇](Java与JVM-知乎文章/01-面试Java岗老喜欢盯着JVM问，有那么多项目要调优吗？ - 花宝宝 的回答.md) | ☐ |
| 47 | MySQL | 建库建表、数据类型选型、utf8mb4、主键外键唯一默认检查约束 | [初始化脚本](数据库/01_初始化数据库.sql) | ☐ |
| 48 | MySQL | 单表查询、条件、排序、分组与 HAVING、多表 join、子查询、union、窗口函数 | [基础查询练习](数据库/02_基础查询练习.sql) | ☐ |
| 49 | MySQL | B+ 树结构、聚簇索引与二级索引、回表、覆盖索引 | [B+ 树选型](小林coding/MySQL学习/index/why_index_chose_bpuls_tree.md) | ☐ |
| 50 | MySQL | 最左前缀、联合索引顺序、索引失效场景、索引下推、页分裂 | [索引面试题](小林coding/MySQL学习/index/index_interview.md)、[索引失效](小林coding/MySQL学习/index/index_lose.md) | ☐ |
| 51 | MySQL | explain 各字段、type 等级、key_len、Extra、慢查询日志 | [索引问题](小林coding/MySQL学习/index/index_issue.md)、[索引详解](https://javaguide.cn/database/mysql/mysql-index.html) | ☐ |
| 52 | MySQL | ACID、四种隔离级别、脏读 / 不可重复读 / 幻读 | [MVCC](小林coding/MySQL学习/transaction/mvcc.md) | ☐ |
| 53 | MySQL | undo 版本链、ReadView、RC 与 RR 差异、快照读与当前读 | [MVCC](小林coding/MySQL学习/transaction/mvcc.md)、[幻读](小林coding/MySQL学习/transaction/phantom.md) | ☐ |
| 54 | MySQL | 全局锁 / 表锁 / 行锁、记录锁 / 间隙锁 / 临键锁、意向锁、死锁排查 | [锁总览](小林coding/MySQL学习/lock/mysql_lock.md)、[加锁规则](小林coding/MySQL学习/lock/how_to_lock.md) | ☐ |
| 55 | MySQL | redo log 两阶段提交、undo log、binlog 三种格式、组提交 | [update 全流程](小林coding/MySQL学习/log/how_update.md)、[三大日志](https://javaguide.cn/database/mysql/mysql-logs.html) | ☐ |
| 56 | MySQL | InnoDB 与 MyISAM 对比、存储引擎选择 | [MySQL 面试题](https://javaguide.cn/database/mysql/mysql-questions-01.html) | ☐ |
| 57 | MySQL | SQL 在 MySQL 中的执行流程 | [执行流程](https://javaguide.cn/database/mysql/how-sql-executed-in-mysql.html) | ☐ |
| 58 | MySQL | Buffer Pool：页、LRU 链表、脏页刷盘 | [Buffer Pool](小林coding/MySQL学习/buffer_pool/buffer_pool.md) | ☐ |
| 59 | MySQL | 慢 SQL 定位、深分页优化、连接池 | [MySQL 面试题](https://javaguide.cn/database/mysql/mysql-questions-01.html) | ☐ |
| 60 | Redis | 五种基本类型与典型用法 | [数据类型·上](https://javaguide.cn/database/redis/redis-data-structures-01.html) | ☐ |
| 61 | Redis | Bitmap、HyperLogLog、GEO、Stream | [数据类型·下](https://javaguide.cn/database/redis/redis-data-structures-02.html) | ☐ |
| 62 | Redis | 应用场景：缓存、分布式锁、计数器、排行榜、延时队列 | [Redis 面试题](https://javaguide.cn/database/redis/redis-questions-01.html) | ☐ |
| 63 | Redis | 惰性删除 + 定期删除、8 种内存淘汰策略 | [Redis 面试题](https://javaguide.cn/database/redis/redis-questions-01.html) | ☐ |
| 64 | Redis | RDB、AOF、混合持久化 | [持久化机制](https://javaguide.cn/database/redis/redis-persistence.html) | ☐ |
| 65 | Redis | 缓存穿透、击穿、雪崩 | [缓存基础](https://javaguide.cn/database/redis/cache-basics.html) | ☐ |
| 66 | Redis | 缓存与数据库一致性：Cache Aside、延迟双删、binlog 订阅 | [缓存基础](https://javaguide.cn/database/redis/cache-basics.html) | ☐ |
| 67 | Redis | 分布式锁：SET NX EX、误删问题、Redisson 看门狗 | [Redis 面试题](https://javaguide.cn/database/redis/redis-questions-01.html) | ☐ |
| 68 | Redis | 主从、哨兵、Cluster、单线程模型、IO 多路复用、大 key 与热 key | [Redis 面试题](https://javaguide.cn/database/redis/redis-questions-01.html) | ☐ |
| 69 | 工具 | Maven：三坐标、依赖范围、生命周期、依赖冲突、多模块 | [Maven 核心概念](https://javaguide.cn/tools/maven/maven-core-concepts.html)、[最佳实践](https://javaguide.cn/tools/maven/maven-best-practices.html) | ☐ |
| 70 | 工具 | Git：常用命令、分支与合并、rebase、冲突解决、PR 流程 | [Git 极简入门](https://javaguide.cn/tools/git/git-intro.html)、[Learn Git Branching](https://learngitbranching.js.org/) | ☐ |
| 71 | 工具 | IDEA：断点、条件断点、远程调试、重构、必备插件 | [IDEA 官方中文文档](https://www.jetbrains.com/zh-cn/help/idea/getting-started.html) | ☐ |
| 72 | 工具 | Docker：镜像 / 容器 / 仓库、Dockerfile、Compose | [Docker 概念](https://javaguide.cn/tools/docker/docker-intro.html)、[实战](https://javaguide.cn/tools/docker/docker-in-action.html) | ☐ |
| 73 | 工具 | Linux 常用命令、权限、进程管理、日志查看 | [Linux 基础](https://javaguide.cn/cs-basics/operating-system/linux-intro.html) | ☐ |
| 74 | 工具 | Shell：变量、运算符、流程控制、函数 | [Shell 基础](https://javaguide.cn/cs-basics/operating-system/shell-intro.html) | ☐ |
| 75 | 工具 | Nginx：反向代理、负载均衡、静态资源 | 《Nginx 核心知识 150 讲》 | ☐ |
| 76 | 计网 | OSI 与 TCP/IP 分层模型 | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 77 | 计网 | HTTP 报文、方法、状态码、头部、缓存头、keep-alive | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 78 | 计网 | HTTP/1.1、HTTP/2 多路复用与二进制分帧、HTTP/3 QUIC | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 79 | 计网 | HTTPS：TLS 握手、对称与非对称配合、证书链 | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 80 | 计网 | TCP 三次握手四次挥手、TIME_WAIT、拥塞控制、可靠传输、粘包拆包 | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 81 | 计网 | UDP、DNS 解析过程、CDN 原理 | [图解网络](https://www.xiaolincoding.com/network/)、[CDN](https://javaguide.cn/high-performance/cdn.html) | ☐ |
| 82 | 计网 | 跨域与预检请求、Cookie / Session / Token | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 83 | 计网 | 轮询、长轮询、SSE、WebSocket、gRPC 的区别与选型 | [图解网络](https://www.xiaolincoding.com/network/) | ☐ |
| 84 | 计网 | RESTful API 设计规范、状态码与幂等 | [API 设计](https://javaguide.cn/distributed-system/api-gateway.html) | ☐ |
| 85 | Web 容器 | Servlet 生命周期、Request / Response、过滤器与监听器 | 《Head First Servlets & JSP》 | ☐ |
| 86 | Web 容器 | Tomcat 连接处理、Servlet 容器、线程模型 | 《深入拆解 Tomcat & Jetty》 | ☐ |
| 87 | Spring | IoC 与 DI：容器、Bean 定义、三种注入方式 | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 88 | Spring | Bean 作用域、生命周期、BeanPostProcessor | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 89 | Spring | 循环依赖与三级缓存 | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 90 | Spring | AOP：切面 / 切点 / 通知、JDK 动态代理与 CGLIB | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 91 | Spring | Spring MVC：DispatcherServlet 流程、参数绑定、HttpMessageConverter | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 92 | Spring | 拦截器、过滤器、AOP 的区别与执行顺序 | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 93 | Spring Boot | @SpringBootApplication 三层注解、自动装配、条件注解 | [Spring Boot 官方文档](https://spring.io/projects/spring-boot#learn) | ☐ |
| 94 | Spring Boot | 配置文件加载优先级、profile、自定义 starter、内嵌容器 | [Spring Boot 官方文档](https://spring.io/projects/spring-boot#learn) | ☐ |
| 95 | Spring Boot | @Transactional、7 种传播行为、失效场景、回滚规则 | [Spring 事务详解](https://javaguide.cn/system-design/framework/spring/spring-transaction.html) | ☐ |
| 96 | Spring Boot | 统一返回体、全局异常、@Valid 参数校验与自定义校验器 | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 97 | Spring Boot | 日志与 traceId、CORS 跨域配置 | [Spring Boot 官方文档](https://spring.io/projects/spring-boot#learn) | ☐ |
| 98 | Spring Boot | 接口文档：Knife4j / Swagger | [Knife4j 文档](https://doc.xiaominfo.com/) | ☐ |
| 99 | MyBatis | Mapper 接口与 XML 映射、#{} 与 ${}、resultMap | [MyBatis 中文文档](https://mybatis.org/mybatis-3/zh/index.html) | ☐ |
| 100 | MyBatis | 动态 SQL、一级缓存与二级缓存 | [MyBatis 中文文档](https://mybatis.org/mybatis-3/zh/index.html) | ☐ |
| 101 | MyBatis | 插件机制与分页（PageHelper） | [MyBatis 中文文档](https://mybatis.org/mybatis-3/zh/index.html) | ☐ |
| 102 | MyBatis-Plus | BaseMapper、条件构造器、分页、逻辑删除、自动填充、乐观锁 | [MyBatis-Plus 官网](https://baomidou.com/) | ☐ |
| 103 | 单元测试 | JUnit 5：断言、生命周期、参数化测试 | [单元测试](https://javaguide.cn/system-design/basis/unit-test.html) | ☐ |
| 104 | 单元测试 | Mockito：mock / spy / verify、静态方法 mock | [单元测试](https://javaguide.cn/system-design/basis/unit-test.html) | ☐ |
| 105 | 单元测试 | Spring Boot Test、MockMvc、单元与集成测试分层 | [Testing the Web Layer](https://spring.io/guides/gs/testing-web/) | ☐ |
| 106 | 设计模式 | SOLID 与单一职责、开闭原则 | 《重学 Java 设计模式》 | ☐ |
| 107 | 设计模式 | 创建型：单例、工厂、建造者 | 《重学 Java 设计模式》 | ☐ |
| 108 | 设计模式 | 结构型：代理、适配器、装饰器、门面 | 《重学 Java 设计模式》 | ☐ |
| 109 | 设计模式 | 行为型：策略、观察者、模板方法、责任链 | 《重学 Java 设计模式》 | ☐ |
| 110 | 设计模式 | 框架中的体现：Spring 与 MyBatis 用了哪些模式 | [Spring 面试题](https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html) | ☐ |
| 111 | 搜索引擎 | 倒排索引、分词器、mapping | [ES 面试题](https://javaguide.cn/database/elasticsearch/elasticsearch-questions-01.html) | ☐ |
| 112 | 搜索引擎 | DSL 查询与聚合 | [ES 面试题](https://javaguide.cn/database/elasticsearch/elasticsearch-questions-01.html) | ☐ |
| 113 | 搜索引擎 | 与 MySQL 的数据同步（双写 / canal / MQ）、分片与集群 | [ES 面试题](https://javaguide.cn/database/elasticsearch/elasticsearch-questions-01.html) | ☐ |
| 114 | 消息队列 | 异步、解耦、削峰；Topic / 分区 / 消费组模型 | [消息队列基础](https://javaguide.cn/high-performance/message-queue/message-queue.html) | ☐ |
| 115 | 消息队列 | RocketMQ、Kafka、RabbitMQ 的差异与选型 | [消息队列基础](https://javaguide.cn/high-performance/message-queue/message-queue.html) | ☐ |
| 116 | 消息队列 | 消息丢失、重复消费与幂等、顺序消息 | [消息队列基础](https://javaguide.cn/high-performance/message-queue/message-queue.html) | ☐ |
| 117 | 消息队列 | 消息积压、事务消息 | [消息队列基础](https://javaguide.cn/high-performance/message-queue/message-queue.html) | ☐ |
| 118 | 分布式 | CAP 与 BASE 理论 | [CAP & BASE](https://javaguide.cn/distributed-system/protocol/cap-and-base-theorem.html) | ☐ |
| 119 | 分布式 | Paxos、Raft、Gossip 协议 | [Paxos](https://javaguide.cn/distributed-system/protocol/paxos-algorithm.html)、[Raft](https://javaguide.cn/distributed-system/protocol/raft-algorithm.html)、[Gossip](https://javaguide.cn/distributed-system/protocol/gossip-protocol.html) | ☐ |
| 120 | 分布式 | 一致性哈希与虚拟节点 | [负载均衡](https://javaguide.cn/high-performance/load-balancing.html) | ☐ |
| 121 | 分布式 | RPC 原理、Dubbo、OpenFeign | [RPC 基础](https://javaguide.cn/distributed-system/rpc/rpc-intro.html)、[Dubbo](https://javaguide.cn/distributed-system/rpc/dubbo.html) | ☐ |
| 122 | 分布式 | 注册中心与配置中心：Nacos、Zookeeper、Apollo | [Nacos 快速开始](https://nacos.io/zh-cn/docs/v2/quickstart/quick-start.html) | ☐ |
| 123 | 分布式 | API 网关：路由、鉴权、限流 | [API 网关](https://javaguide.cn/distributed-system/api-gateway.html)、[Gateway 常见问题](https://javaguide.cn/distributed-system/spring-cloud-gateway-questions.html) | ☐ |
| 124 | 分布式 | 分布式 ID：UUID、雪花算法、Leaf、UidGenerator | [分布式 ID](https://javaguide.cn/distributed-system/distributed-id.html) | ☐ |
| 125 | 分布式 | 分布式事务：2PC、TCC、本地消息表、Seata AT / SAGA | [Seata 官网](https://seata.apache.org/zh-cn/) | ☐ |
| 126 | 分布式 | 链路追踪：SkyWalking、TraceID 透传 | [SkyWalking](https://skywalking.apache.org/) | ☐ |
| 127 | 分布式 | 分布式锁：Redis 实现与 Zookeeper 实现 | [Redis 面试题](https://javaguide.cn/database/redis/redis-questions-01.html) | ☐ |
| 128 | 高性能 | CDN 原理与使用 | [CDN 总结](https://javaguide.cn/high-performance/cdn.html) | ☐ |
| 129 | 高性能 | 读写分离、主从复制延迟 | [读写分离与分库分表](https://javaguide.cn/high-performance/read-and-write-separation-and-library-subtable.html) | ☐ |
| 130 | 高性能 | 垂直与水平拆分、sharding-jdbc、分片键、跨库 join 与分页 | [读写分离与分库分表](https://javaguide.cn/high-performance/read-and-write-separation-and-library-subtable.html) | ☐ |
| 131 | 高性能 | 四层与七层负载均衡、常见算法、Nginx 与 Spring Cloud LoadBalancer | [负载均衡](https://javaguide.cn/high-performance/load-balancing.html) | ☐ |
| 132 | 高可用 | 限流算法、降级、熔断状态机、Sentinel | [服务限流](https://javaguide.cn/high-availability/limit-request.html) | ☐ |
| 133 | 高可用 | 超时与重试：次数、幂等、退避 | [服务限流](https://javaguide.cn/high-availability/limit-request.html) | ☐ |
| 134 | 高可用 | 容灾：RTO / RPO、备份、多可用区、异地多活 | [面试拷问第 8 题](1107-后端面试拷问.md) | ☐ |
| 135 | 高可用 | 监控告警：指标、日志、链路 | [SkyWalking](https://skywalking.apache.org/) | ☐ |
| 136 | 微服务 | 服务拆分原则与边界、粒度 | [Spring Cloud 教程](https://www.bilibili.com/video/BV1gW421P7RD/) | ☐ |
| 137 | 微服务 | Spring Cloud Alibaba：Nacos、Gateway、Sentinel、OpenFeign、Seata | [Spring Cloud 教程](https://www.bilibili.com/video/BV1gW421P7RD/) | ☐ |
| 138 | 微服务 | 服务治理：灰度发布、隔离、熔断 | [Spring Cloud 教程](https://www.bilibili.com/video/BV1gW421P7RD/) | ☐ |
| 139 | 云原生 | 容器与 Kubernetes：Pod、Deployment、Service、Ingress | [K8s 中文文档](https://kubernetes.io/zh-cn/docs/home/) | ☐ |
| 140 | 云原生 | CI/CD 与 DevOps 流水线 | [K8s 中文文档](https://kubernetes.io/zh-cn/docs/home/) | ☐ |
| 141 | 云原生 | Service Mesh 概念 | [K8s 中文文档](https://kubernetes.io/zh-cn/docs/home/) | ☐ |
| 142 | AI 应用 | 大模型基础：Token、上下文窗口、采样参数 | [AI 知识体系](https://javaguide.cn/ai/) | ☐ |
| 143 | AI 应用 | LLM API 调用与流式输出 | [转 AI 路线](https://javaguide.cn/roadmap/java-to-ai-roadmap.html) | ☐ |
| 144 | AI 应用 | RAG：文档切分、向量化、检索、重排 | [转 AI 路线](https://javaguide.cn/roadmap/java-to-ai-roadmap.html) | ☐ |
| 145 | AI 应用 | Agent：工具调用、ReAct、记忆、MCP | [转 AI 路线](https://javaguide.cn/roadmap/java-to-ai-roadmap.html) | ☐ |
| 146 | 项目实战 | 环境：JDK 17 + MySQL 8 + Redis，版本与所选分支对齐 | [项目清单](Java与JVM-知乎文章/00-Java后端补充资料清单.md) | ☐ |
| 147 | 项目实战 | 模块划分：mall-admin、mall-portal、mall-mbg、mall-search、mall-security | [项目清单](Java与JVM-知乎文章/00-Java后端补充资料清单.md)、[mall 仓库](https://github.com/macrozheng/mall) | ☐ |
| 148 | 项目实战 | 商品查询链路：Controller → Service → Mapper → SQL | [项目清单](Java与JVM-知乎文章/00-Java后端补充资料清单.md) | ☐ |
| 149 | 项目实战 | 商品修改链路：DTO / VO 转换、字段落库、新增字段 | [项目清单](Java与JVM-知乎文章/00-Java后端补充资料清单.md) | ☐ |
| 150 | 项目实战 | 购物车与下单：订单生成、库存扣减、价格计算、订单状态机 | [下单实现](https://github.com/macrozheng/mall/blob/master/mall-portal/src/main/java/com/macro/mall/portal/service/impl/OmsPortalOrderServiceImpl.java) | ☐ |
| 151 | 项目实战 | 事务边界判断与回滚验证 | [项目清单](Java与JVM-知乎文章/00-Java后端补充资料清单.md) | ☐ |
| 152 | 项目实战 | 并发下单超卖复现与修复（乐观锁 / Redis 预扣库存） | [项目清单](Java与JVM-知乎文章/00-Java后端补充资料清单.md) | ☐ |
| 153 | 项目实战 | 二次开发：新增业务模块（表设计 → 接口 → 测试） | [作者教程](https://www.macrozheng.com/) | ☐ |
| 154 | 面试 | Java、集合、并发、JVM 高频自测 | [面试拷问](1107-后端面试拷问.md) | ☐ |
| 155 | 面试 | MySQL、Redis、计网、Spring 高频自测 | [面试拷问](1107-后端面试拷问.md) | ☐ |
