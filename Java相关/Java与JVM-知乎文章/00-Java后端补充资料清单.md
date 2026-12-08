# Java 后端基础学习资料与业务实操项目

更新日期：2026-10-23。
用途：Java 后端学习、求职。已有 Java 语法基础。
筛选标准：文章先讲概念和基本使用；项目具备完整业务、数据库、启动文档，可在 IDE 中打断点跟踪。
本清单替换上一版偏源码分析与零散 Demo 的推荐。项目尚未在本机安装或运行。

## 一、主项目：mall 电商系统

- [GitHub 后端项目](https://github.com/macrozheng/mall)
- [作者项目教程](https://www.macrozheng.com/)
- [Windows 后端环境搭建](https://www.macrozheng.com/mall/start/mall_deploy_windows.html)
- [管理端前端](https://github.com/macrozheng/mall-admin-web)
- [用户端前端](https://github.com/macrozheng/mall-app-web)

这是有完整电商业务的开源项目，包含商品、购物车、订单、会员、促销、权限等模块。适合以业务请求为入口跟踪 Controller → Service → Mapper → MySQL。这里的完整业务不代表已独立核验其商业生产使用情况。

作者 README 当前标明：master 使用 Spring Boot 3.5 + JDK 17；dev-v2 使用 Spring Boot 2.7 + JDK 8。建议选 master，构建与部署以该分支实际配置为准。

上面的 Windows 部署文章仍包含 JDK 8 / MySQL 5.7 等旧版说明，适合了解环境搭建步骤；不能直接把其版本要求套到 master。配置版本应以所选分支的 pom.xml、配置文件与 README 为准。

主要后端模块：mall-admin 为管理后台接口，mall-portal 为用户端业务接口，mall-mbg 为生成的数据库访问代码，mall-search 为商品搜索，mall-security 为认证授权公共模块。

### 建议调试路线

以下是建议的练习顺序，不表示已经在本机验证了运行结果。

1. 商品查询：从查询接口进入，观察参数、分页、Service 调用、SQL 与返回结果。
2. 商品修改：跟踪字段如何从请求写入数据库，再自行增加一个字段或筛选条件。
3. 购物车：观察商品列表、数量、价格如何组织和计算，理解 List / Map 在业务中的用途。
4. 创建订单：在 [OmsPortalOrderServiceImpl](https://github.com/macrozheng/mall/blob/master/mall-portal/src/main/java/com/macro/mall/portal/service/impl/OmsPortalOrderServiceImpl.java) 中跟踪订单生成逻辑、数据库更新和库存处理。
5. 事务实验：在本地练习分支中制造中途失败，观察相关写入是否回滚。先判断实际事务边界，再修改。
6. 并发实验：并发发送多个业务请求，观察库存、重复提交和数据库锁；需要练习线程池时，再自行新增异步查询或批处理功能。不要为了使用线程池随意并行化原有事务内写操作。

先完成商品查询/修改，再进入订单链路。部署文档涉及多个组件，按所选模块和版本准备其真实依赖。

### 备用项目

[litemall](https://github.com/linlinjava/litemall)：包含商品、购物车、下单、订单和后台管理，仓库提供 SQL 初始化与启动步骤。可作为规模较小的商城备选，但技术栈偏旧，作者明确定位为学习练习项目，微信登录/支付需要额外配置。当前主推仍是 mall。

## 二、基础学习文章

### 1. 集合

- [Java 集合常见知识点与面试题总结（上）](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/java-collection-questions-01.md)
- [Java 集合常见知识点与面试题总结（下）](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/java-collection-questions-02.md)

虽然题名包含面试题，内容适合先建立集合的基本认识。先读 List / Set / Map / Queue、常用实现、特点及使用场景；暂不逐行读 HashMap 或 ConcurrentHashMap 源码。
项目结合点：商品列表、购物车、按商品 ID 组织数据、去重与分组。

### 2. 并发

- [深入浅出 Java 多线程：目录](https://github.com/RedSpider1/concurrent/blob/develop/SUMMARY.md)：先读基础篇 1—5 章，再选读线程池、阻塞队列、锁与并发容器。
- [Java 并发常见知识点与面试题总结（上）](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-01.md)：作为线程、线程安全等基础概念的补充。
- [Java 线程池详解](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-thread-pool-summary.md)：掌握线程池用途、参数、执行流程、队列和拒绝策略即可，源码部分后读。

先学为什么需要并发、什么是线程安全、锁如何使用、线程池怎么提交和结束任务。AQS、CAS 底层实现与生产性能治理后续再读。
项目结合点：并发请求、共享数据、库存一致性；线程池功能可在后续练习分支中自行添加。

### 3. Spring Boot

- [Spring Boot 官方入门：Building an Application with Spring Boot](https://spring.io/guides/gs/spring-boot/)
- [Spring 官方 REST 接口入门：Building a RESTful Web Service](https://spring.io/guides/gs/rest-service/)
- [中文 Spring Boot 入门资料](https://github.com/CodingDocs/springboot-guide)：按基础目录阅读介绍、首个接口、配置读取、异常处理等。该资料基于 Boot 2，具体依赖及 API 对照主项目的 Boot 3 版本。

学习重点：项目如何启动、配置文件、Controller / Service / Mapper 职责、依赖注入、请求参数、JSON 返回、异常处理。自动装配源码先不作为主线。
项目结合点：用断点跟踪一个商品查询接口的完整调用过程。

### 4. 数据库与事务

- [小林：索引常见面试题](https://xiaolincoding.com/mysql/index/index_interview.html)：先掌握索引的用途、常见类型与基本使用。
- [小林：事务隔离级别是怎么实现的？](https://xiaolincoding.com/mysql/transaction/mvcc.html)：先读 ACID、隔离级别、脏读/不可重复读/幻读，MVCC 细节后读。
- [JavaGuide：Spring 事务详解](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-transaction.md)：先学为什么需要事务、如何使用 @Transactional、异常和回滚。
- [Spring 官方事务入门](https://spring.io/guides/gs/managing-transactions/)：作为短篇使用教程，不作为业务主项目。

项目结合点：商品表查询、订单与订单明细写入、库存更新、异常回滚。MySQL 隔离级别和锁行为要在 MySQL 环境验证。

## 三、怎样结合学习

先用基础文章补对应概念，然后在 mall 中找到一个业务接口，发起请求并逐步调试，记录请求参数、调用链、SQL、数据变化与返回结果。掌握一条链后再修改功能并验证。

本轮不再把源码阅读仓库、并发 API 示例或 Hello World 工程当作你需要的业务主项目。
知乎上本次无法读取全文的候选链接不放入主读清单；前述 GitHub 作者仓库、作者网站和 Spring 官方文章可直接作为学习入口。
