---
title: 面试Java岗老喜欢盯着JVM问，有那么多项目要调优吗？ - 花宝宝 的回答
source: https://www.zhihu.com/question/635702355/answer/2021846038965757371
fetched: 2026-10-22
---

九成项目不需要调 JVM，但这道题能一秒分出谁背的谁真查过线上问题。

G1 和 ZGC 的区别背得滚瓜烂熟，追一句"线上碰到过 GC 问题吗，怎么查的"，立刻卡壳。面试官盯着 JVM 问，要的不是参数值，是排查路径。

大部分项目 QPS 三位数以下，G1 默认配置跑得好好的，接口慢了查一圈，十有八九是 SQL 没走索引或者代码里循环调了远程接口。但有几种情况确实得动手：接口 RT 出现周期性毛刺、服务内存只涨不降重启才能续命、容器里莫名其妙被 OOM Killed。碰到这些症状的时候，知道从哪下手查，比背一百个 `-XX` 参数管用。

`-Xmx` 设多大、G1 和 ZGC 怎么选、新生代老年代比例多少，这些参数背一背都能答。面试官真正想听的不是参数值，是碰到问题的时候怎么一步步定位到需要调这个参数。

一个 Spring Boot 服务，上线三天后开始偶发超时。运维说 CPU 不高、内存没爆、网络没丢包。这时候怎么查？

先看 GC：

![Image 1](https://picx.zhimg.com/50/v2-e6ddf12344a087af67bb3966a17b4eb7_720w.jpg?source=2c26e567)

这条命令每秒打印一次 GC 状态。重点看几个列：`YGC`（Young GC 次数）、`YGCT`（Young GC 累计耗时）、`FGC`（Full GC 次数）、`FGCT`（Full GC 累计耗时）、`O`（Old 区使用率）。

正常的 Spring Boot 服务，Old 区使用率在 30%~60% 之间波动，Full GC 一天可能就一两次甚至没有。如果 `jstat` 打出来 Old 区 95%，Full GC 每隔几分钟来一次，每次停顿几百毫秒，超时的原因基本就在这了。

但光知道 Full GC 频繁还不够，得知道是什么对象把老年代撑满的。这时候上第二个命令：

![Image 2](https://picx.zhimg.com/50/v2-7529057afba3fff1d402f274187ba403_720w.jpg?source=2c26e567)

这条命令会触发一次 Full GC（因为 `:live` 参数只统计存活对象），然后按占用内存大小排序列出前 30 个类。如果排在前面的是 `byte[]`、`char[]`、`String` 这些基础类型，说明是业务代码里创建了大量字符串或字节数组。如果排在前面的是某个业务 DTO 或者 `HashMap$Node`，那就更明确了，直接去查哪段代码在批量创建这些对象。

能说出这个排查路径的候选人，面试官知道他处理过线上问题。只会背"G1 适合大堆、ZGC 低延迟"的候选人，一追问就露馅。

面试官追问的套路基本是这样的：先问"GC 有哪几种"，这是送分题。然后问"线上碰到过 GC 问题吗"，这是分水岭。再问"怎么定位的、最后怎么解决的"，这才是真正在考的东西。三个问题下来，背八股的和真干过的，区别很明显。

## **九成项目的瓶颈不在 JVM**

JDK 8 默认用 Parallel GC，JDK 9+ 默认 G1。Spring Boot 应用如果堆设了 2G 到 4G，G1 的默认配置已经把 Young GC 控制在 10ms 以内了。

什么叫"够用"？三个指标：接口 P99 在 50ms 以下，GC 停顿占比不到总响应时间的 1%，监控曲线平滑没有毛刺。满足这三条，JVM 参数一个都不用动。

大部分业务系统的性能瓶颈根本不在 JVM 层。一个列表接口慢了，十有八九是 SQL 问题，没加索引、`SELECT *` 拉了二十个字段、分页用了 `LIMIT 100000, 10`。把慢查询修了，RT 从 800ms 降到 20ms，跟 JVM 半毛钱关系没有。

还有一种典型的误判：代码里在循环中调用远程接口。查一个订单列表，每条订单要调一次用户服务拿用户名，十条订单十次 RPC。每次 RPC 耗时 20ms，串行调用就是 200ms。改成批量查询一次拿回来，RT 直接降到 30ms。这种问题跟 JVM 没有任何关系，但不少人第一反应是"是不是 GC 导致的"。

判断瓶颈在不在 JVM 有个简单办法：用 Arthas 的 `trace` 命令看接口耗时分布。

![Image 3](https://picx.zhimg.com/50/v2-345bfea0d243e030c7952e4bf0433692_720w.jpg?source=2c26e567)

Arthas 会把这个方法内部每一步的耗时都打出来。如果 90% 的时间花在数据库查询或者 RPC 调用上，JVM 调优就是在错误的方向上使劲。

## **"伪 JVM 问题"：RSS 高不等于内存泄漏**

服务内存占用高。运维一看 RSS 3G，堆才设了 1G，慌了，以为内存泄漏。

Java 进程的内存不只有堆。Metaspace 存类信息，线程栈每个线程默认 1MB（`-Xss` 控制），NIO DirectBuffer 做网络 IO 的缓冲区，JIT 编译后的机器码缓存（CodeCache），还有 JVM 自身的数据结构。这些加起来，RSS 比 `-Xmx` 大一倍都正常。

想看清楚每块占了多少，启动参数加上：

![Image 4](https://picx.zhimg.com/50/v2-40903bf7f267b7fff9570a6316f19952_720w.jpg?source=2c26e567)

运行时用 `jcmd` 查看：

![Image 5](https://pic1.zhimg.com/50/v2-863e2448afd6c2ebe94c8e9289a1a6bd_720w.jpg?source=2c26e567)

输出会按区域列出：Java Heap、Class（Metaspace）、Thread、Code（JIT 编译缓存）、GC、Internal、Symbol 等。哪块占得多一目了然。

如果 Thread 占了 500MB，说明线程数太多。Tomcat 默认最大 200 线程，每个 1MB 就是 200MB，再加上业务代码里自己创建的线程池，很容易到 500MB。这不是泄漏，是线程数该控制了。

如果 Class 区域持续增长不回收，可能是动态生成类的框架（比如 CGLIB、Groovy 脚本引擎）在不断加载新类。Metaspace 默认没有上限（JDK 8 的 PermGen 有上限，Metaspace 没有），加一个 `-XX:MaxMetaspaceSize=256m`，至少能让问题暴露得更早而不是把整台机器的内存吃光。

这些都不是"调优"，是理解 JVM 内存模型而已。

## **真需要调的场景长什么样**

电商大促，流量是平时的十倍。平时 Young GC 一秒一次、每次 5ms，大促期间对象创建速率暴涨，Young 区秒满，GC 频率飙到一秒三四次，偶尔还会触发 Mixed GC。接口 P99 从 30ms 跳到 200ms。

这时候先把 GC 日志打开。

JDK 8：

![Image 6](https://pic1.zhimg.com/50/v2-32439bfb7c33dd3c31883e4a31680b3f_720w.jpg?source=2c26e567)

JDK 9+：

![Image 7](https://pica.zhimg.com/50/v2-6c8255cfb255a407f6385bb3f4b4b6b5_720w.jpg?source=2c26e567)

生产环境建议常开 GC 日志，性能损耗可以忽略不计（官方文档的说法是"negligible"），但出问题的时候没有日志就只能猜。

日志拿到之后，GCEasy（[http://gceasy.io](http://gceasy.io)）在线扔进去分析，或者用 GCViewer 本地打开。重点看几个数据：

Young GC 的平均耗时和最大耗时。正常应该在 10ms 以内，超过 50ms 就要关注了。

Young GC 之后有多少对象被晋升到老年代（Promotion）。如果每次 Young GC 都有几十 MB 的对象晋升，说明 Young 区太小，对象还没来得及被回收就被赶到老年代了。

Mixed GC 或 Full GC 的触发频率。G1 的 Mixed GC 在老年代占用超过 `InitiatingHeapOccupancyPercent`（默认 45%）时触发，如果频繁触发说明老年代增长太快。

看完日志，问题指向哪就调哪。Young 区太小导致对象过早晋升：

![Image 8](https://picx.zhimg.com/50/v2-62931bb2bc85e0d915e3a2252faf7d7a_720w.jpg?source=2c26e567)

默认 G1 的 Young 区占堆的 5%~60%，JVM 自动调整。但大促期间对象创建速率突然暴涨，自动调整可能跟不上，手动把下限抬高能让 Young 区有更多空间容纳短命对象。

大对象的问题也很常见。G1 里超过 Region 大小一半的对象算 Humongous 对象，会分配到专门的 Humongous Region，不走 Young 区，只有 Mixed GC 或 Full GC 才能回收。比如一次性查了几万条数据序列化成一个大 JSON 字符串，这个字符串可能就是 Humongous 对象。

![Image 9](https://picx.zhimg.com/50/v2-e42456afa3e1bbafa5e4cab8ec1370ed_720w.jpg?source=2c26e567)

Region 默认大小根据堆大小自动计算（1MB~32MB），手动调大可以让更多对象走正常的 Young 区分配路径。但这个参数改了之后 Region 数量会减少，G1 的调度灵活性会下降，不能无脑调大。

如果问题是 GC 停顿时间太长：

![Image 10](https://pica.zhimg.com/50/v2-71aa67ac652c5ec73034061cb4c229a8_720w.jpg?source=2c26e567)

G1 会尽量把每次 GC 停顿控制在这个目标以内。默认是 200ms，对延迟敏感的服务可以调到 100ms 甚至 50ms。但目标设太低，G1 每次回收的区域就少，回收速度可能跟不上分配速度，反而导致更频繁的 GC。

这里有个经常被误解的坑：`MaxGCPauseMillis` 不是硬上限，是"尽量目标"。设了 100ms 不代表每次 GC 一定在 100ms 以内，G1 只是会朝这个目标去调整回收策略。实际停顿超过目标值是完全正常的，特别是在 Mixed GC 和 Full GC 的时候。面试里不少人把这个参数理解成"设了 100ms 就保证 100ms"，一问就错。真正要硬保证停顿上限，得上 ZGC。

但说实话，大促场景下最有效的手段往往不是调 JVM。加机器分流、加缓存降低对象创建速率、把大查询拆成分页批量，这些代码层面的改动效果远比调参数大。参数调完了该慢还是慢，代码改对了参数都不用动。

## **容器环境下的坑倒是真实存在**

JDK 8u131 之前，JVM 读的是宿主机的 CPU 核数和内存总量，不是容器的 limits。一台 64 核的宿主机上跑一个 limits 2 核的容器，JVM 算出来的 GC 线程数按 64 核来算。`ParallelGCThreads` 默认公式是核数 ≤ 8 时等于核数，超过 8 时为 `8 + (N-8) * 5/8`，64 核算出来 43 个 GC 线程，全挤在 2 个 CPU 核上互相抢，GC 停顿反而更长。

`-XX:+UseContainerSupport` 在 JDK 8u191 之后默认开启，JDK 11+ 基本不用操心。但老项目升级 JDK 的时候，这个坑踩过的人不少。

验证 JVM 是否正确识别了容器资源：

![Image 11](https://pica.zhimg.com/50/v2-7ac024cbca3c86a41dfc57f796c568c4_720w.jpg?source=2c26e567)

如果输出的 `ActiveProcessorCount` 跟容器的 CPU limits 对不上，说明容器感知没生效，需要手动指定：

![Image 12](https://picx.zhimg.com/50/v2-6ff472952d73ba9dd10759e78b7af2e1_720w.jpg?source=2c26e567)

容器里还有一个更隐蔽的问题：Kubernetes 的 memory limits 包含了整个进程的 RSS，不只是堆。堆设了 limits 的 80% 看着很安全，但 Metaspace、线程栈、DirectBuffer、CodeCache 加起来一超，OOM Killed。而且被 K8s kill 的进程不会生成 HeapDump，日志里只有一行 `OOMKilled`，排查起来很痛苦。

比较稳妥的做法：

![Image 13](https://pica.zhimg.com/50/v2-58d054c1e4b977e0a920d20d3051890e_720w.jpg?source=2c26e567)

让 JVM 自己根据容器可用内存算堆大小，剩下 30% 留给非堆区域。比手动算 `-Xmx` 靠谱，因为不同环境的容器 limits 可能不一样，硬编码 `-Xmx` 换个环境就得改。

再加一条保险：

![Image 14](https://picx.zhimg.com/50/v2-9e50263775f0d846277ccb5243cf3d85_720w.jpg?source=2c26e567)

Java 层面的 OOM 至少能留下 dump 文件。K8s OOM Killed 救不了，但 Java 自己的 `OutOfMemoryError` 能兜住。

## **G1、ZGC、Shenandoah 怎么选**

面试经常问"G1 和 ZGC 有什么区别"，背答案谁都会。但实际选型的判断标准只有一个：停顿时间的容忍度。

**G1** 是目前最稳的选择。JDK 9 开始做默认 GC，经过了十几个版本的打磨，生产环境踩过的坑基本都修完了。堆在 4G~16G 的范围内，G1 的表现很均衡。停顿时间通常在 10ms~200ms 之间，取决于堆大小和 `MaxGCPauseMillis` 的设置。

**ZGC** 的卖点是亚毫秒级停顿。不管堆多大，停顿时间都控制在 1ms 以内。JDK 15 开始可以生产使用，JDK 21 已经比较成熟了。适合对延迟极度敏感的场景，比如交易系统、实时计算。代价是吞吐量比 G1 低一些（大约 5%~10%），而且 ZGC 的内存占用会比 G1 高，因为它用了染色指针和多重映射。

**Shenandoah** 和 ZGC 定位类似，也是低停顿 GC，但它是 Red Hat 主导的，Oracle JDK 里没有，只有 OpenJDK 才有。如果用的是 Amazon Corretto 或者 Red Hat 的 JDK 发行版，可以考虑。

实际选型建议：

堆 8G 以下、延迟要求不苛刻（P99 < 100ms）的业务服务，G1 就够了，不用折腾。

堆 16G 以上、或者延迟要求 P99 < 10ms 的场景，试试 ZGC。但要在预发布环境充分压测。ZGC 有个容易踩的坑：它用染色指针做并发标记，需要额外的内存映射，实际内存占用会比 G1 高不少。一个 `-Xmx4g` 的服务，G1 下 RSS 大致 5~6G，换 ZGC 之后 RSS 可能翻到 8G 甚至更高（ZGC 的多重映射会让 RSS 看起来虚高，`pmap` 能看到多份映射）。容器环境下如果 memory limits 没跟着调大，切过去直接 OOM Killed，日志里还看不出跟 GC 有关系。

不确定选哪个？选 G1。等 G1 真的满足不了需求了再换，别提前优化。

GC 选型这件事，面试聊两分钟就够了。真正能聊出深度的是下面这个话题。

## **Old 区只涨不降，泄漏怎么查**

面试问 JVM 调优，有一半概率会追问到内存泄漏。排查套路是固定的，走一遍就会了。

**症状**：服务运行一段时间后 Old 区使用率持续上升，Full GC 回收不掉多少空间，最终 OOM 或者被运维重启。

**确认是不是真的泄漏。**

![Image 15](https://picx.zhimg.com/50/v2-a838e09f56797937a5939dfc45e7c56e_720w.jpg?source=2c26e567)

每 5 秒看一次，连续观察半小时。如果 Old 区使用率（`O` 列）在每次 Full GC 之后的最低点越来越高（比如第一次 Full GC 后 30%，第二次 40%，第三次 55%），基本确认是泄漏。如果 Full GC 后能回到差不多的水平，那只是老年代增长正常，不是泄漏。

**拿 dump。**

![Image 16](https://pic1.zhimg.com/50/v2-e70c6f4d6c110c8e845540a7e3df950f_720w.jpg?source=2c26e567)

注意 `live` 参数会触发一次 Full GC，生产环境执行的时候会有一次停顿。如果服务已经快 OOM 了，这次 Full GC 可能时间很长。另一个选择是用 `-XX:+HeapDumpOnOutOfMemoryError` 让 JVM 在 OOM 的时候自动 dump，但这样拿到的 dump 可能非常大，下载和分析都费时间。

**用 MAT 分析。**

Eclipse MAT（Memory Analyzer Tool）打开 dump 文件，直接看 Leak Suspects 报告。MAT 会自动分析哪些对象占了最多内存、它们的 GC Root 引用链是什么。

常见的泄漏模式：

`static` 的 `Map` 或 `List` 只往里加不往外删。比如一个本地缓存用 `HashMap` 实现，没有过期策略，数据越积越多。

`ThreadLocal` 用完没 `remove()`。在线程池环境下，线程不会销毁，`ThreadLocal` 里的对象就一直留着。

监听器或回调注册了没注销。Spring 的 `ApplicationListener` 如果注册在一个不断创建销毁的 Bean 上，监听器列表会越来越长。

连接池泄漏。数据库连接或 HTTP 连接借出去没还回来，连接对象和它关联的缓冲区一直被引用。

MAT 的 Dominator Tree 视图能看到哪些对象"支配"了最多内存。找到最大的那个，顺着引用链往上查，通常就能定位到泄漏点。

## **背参数的和讲排查过程的，完全两个级别**

背参数谁都会，面试官听到第三个参数就走神了。换个思路，讲一个完整的排查过程。下面三个场景，挑一个跟自己业务沾边的，面试直接用。

**场景一：Excel 导出撑爆老年代**

"线上服务 4C8G Pod，JDK 17 + G1，默认参数。有一次大批量数据导出接口上线后，监控发现 Mixed GC 频率明显上升。`jstat` 看到 Old 区增长很快，`jmap -histo` 排在前面的是 `byte[]` 和 `org.apache.poi.xssf` 相关的对象。定位到是代码里用了 `XSSFWorkbook`，十万条记录整个工作簿都在内存里。改成 `SXSSFWorkbook` 流式写入，Old 区恢复正常。"

**场景二：本地缓存没有过期策略**

"接口偶发超时，CPU 和网络都正常。`jstat` 看到 Full GC 每隔几分钟来一次，`jmap -histo` 发现大量 `HashMap$Node`。排查到是一个本地缓存用 `HashMap` 实现的，只往里加不往外删，数据量越来越大。换成 Caffeine 加了 TTL 和 maximumSize，Full GC 消失，P99 回到 20ms。"

**场景三：容器里被 OOM Killed**

"服务在 K8s 上跑，memory limits 4G，`-Xmx` 设了 3G。隔几天就被 OOM Killed 一次，但 Java 层面没有 OOM 日志。`jcmd` 看 NativeMemoryTracking，发现 Thread 区域占了 800MB，Tomcat 线程池 + 业务线程池 + 定时任务线程加起来快 800 个线程。把几个线程池的 maxPoolSize 砍下来，再把 `-Xmx` 降到 2.5G，稳定了。"

三段话有个共同点：没有一个是靠调 `-XX` 参数解决的，全是代码或配置层面的改动。面试官要的就是这个判断力。

面试回答的框架就五步：现象 → 工具 → 发现 → 解决 → 效果。不只是 JVM 的题，所有排查类问题都能套。

## **一小时搞定 JVM 面试准备**

面试准备 JVM 不是去背参数表，是找一个跑着的 Spring Boot 服务，亲手操作一遍。

`jstat -gcutil <pid> 1000` 看一遍 GC 状态，记住正常情况下各个区域的使用率是什么水平。

`jmap -histo:live <pid> | head -20` 看一遍对象分布，知道哪些类的实例最多。

`-Xlog:gc*` 打开跑半小时，拿 GCEasy 分析一遍日志，看看 Young GC 的频率和耗时。

`jcmd <pid> VM.native_memory summary` 看一遍非堆内存分布，知道 RSS 为什么比 `-Xmx` 大。

`jstack <pid>` 打一次线程快照，看看线程池里有多少线程在跑、有没有死锁。

这五个命令，每个花十分钟，总共不到一小时。操作一次之后，面试的时候讲出来的东西跟背出来的完全不一样。

最后放一个排查速查清单，线上碰到问题直接对着走：

**接口偶发超时，CPU 和网络正常** → `jstat -gcutil` 看 GC 频率 → Full GC 频繁就 `jmap -histo:live` 看谁占的内存 → 定位到代码改掉

**服务 RSS 很高但业务正常** → `-XX:NativeMemoryTracking=summary` 打开 → `jcmd VM.native_memory summary` 看各区域占比 → Thread 多就砍线程池，Class 涨就查动态类加载

**容器里被 OOM Killed 没有 Java 日志** → 先确认 `-Xmx` 没超过 limits 的 70% → 检查线程数和 DirectBuffer → 加 `-XX:+HeapDumpOnOutOfMemoryError` 兜底

**Old 区使用率持续上升不回落** → `jstat` 连续观察确认 Full GC 后最低点在涨 → `jmap -dump` 拿 dump → MAT 看 Leak Suspects 和 Dominator Tree

**Young GC 频率突然飙高** → GC 日志看 Promotion 数据 → 晋升量大就调大 Young 区 → 有 Humongous 分配就调大 RegionSize 或者改代码减少大对象