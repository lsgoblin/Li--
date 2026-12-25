# Shopping System — Spring AOP 实践

Java EE 课程 Lecture 7 的 Programming Practice：**用 AOP 实现日志与性能监控**，同时按题目要求加上授权切面和输入校验切面。商品服务、订单服务里只有业务逻辑，日志 / 权限 / 校验全部由切面织入，业务代码一行未改。

## 技术栈

- Spring Boot 3.3.5 + Spring AOP（AspectJ）
- Java 17 及以上（本机用 Java 21 验证通过）

## 运行

```bash
mvn spring-boot:run
```

如果 8080 端口被占用：

```bash
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=18080
```

也可以先打包再运行：

```bash
mvn -DskipTests package
java -jar target/shopping-system-1.0.0.jar
```

## 启动后的自动演示

应用启动后会跑一段演示，验证切面确实生效，控制台输出：

```
========== AOP DEMO START ==========
[LOG] --> ProductService.search(..) args=[key]
[PERF] ProductService.search(..) took 17 ms
[LOG] <-- ProductService.search(..) result=[#1 Mechanical Keyboard (399.00)]
[1] alice searches 'key': [#1 Mechanical Keyboard (399.00)]
[2] alice places order: Order#1(product=2, quantity=3)
[3] guest denied: Permission denied: user 'guest' cannot call placeOrder
[4] bad input rejected: Invalid input: quantity must be greater than 0
========== AOP DEMO END ==========
```

## HTTP 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/products?keyword=key` | 按名称模糊搜索商品 |
| POST | `/api/orders` | 下单，JSON：`{"productId":1,"quantity":2}` |
| GET | `/api/orders` | 查看已下单列表 |

请求头 `X-User` 表示当前用户，默认 `alice`；`alice` 和 `admin` 有权限，其他用户返回 403。

```bash
curl "http://localhost:8080/api/products?keyword=monitor" -H "X-User: alice"
curl -X POST "http://localhost:8080/api/orders" -H "Content-Type: application/json" -H "X-User: alice" -d '{"productId":1,"quantity":2}'
curl -X POST "http://localhost:8080/api/orders" -H "Content-Type: application/json" -H "X-User: guest" -d '{"productId":1,"quantity":1}'   # 403
curl -X POST "http://localhost:8080/api/orders" -H "Content-Type: application/json" -H "X-User: alice" -d '{"productId":1,"quantity":0}'  # 400
```

## 四个切面

| 切面 | 作用 | 对应题目步骤 |
| --- | --- | --- |
| `LoggingAspect` | 记录 service 方法的入参、返回值、异常 | 日志 |
| `PerformanceAspect` | 统计耗时，超过 50ms 打印慢调用告警 | 性能监控 |
| `AuthorizationAspect` | 调用 service 前检查用户权限，无权限抛 `SecurityException` | 步骤 2 |
| `ValidationAspect` | 搜索关键字非空、下单数量 > 0、商品必须存在 | 步骤 3 |

所有切面都只拦截 `com.example.shopping.service..*.*(..)`，因此 `ProductService`、`OrderService` 的源码保持干净（步骤 4）。
