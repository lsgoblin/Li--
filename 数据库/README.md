# 数据库基础实践

本目录使用你电脑上已经安装好的 **SQL Server 2022 Developer Edition**。练习数据库名为：

```text
AIBackendPractice
```

它与系统数据库隔离，可以专门用于建表、查询和修改数据的练习。

## 学习顺序

1. 运行 [01_初始化数据库.sql](01_初始化数据库.sql)，创建数据库、4 张表和示例数据。
2. 打开 [02_基础查询练习.sql](02_基础查询练习.sql)，从上往下逐段执行。
3. 先自己完成文件末尾的 10 道练习，再检查查询结果。

## 当前表结构

| 表 | 用途 |
|---|---|
| `Departments` | 院系 |
| `Students` | 学生 |
| `Courses` | 课程 |
| `Enrollments` | 学生选课和成绩，是学生与课程的关联表 |

关系如下：

```text
Departments 1 ---- N Students
Students    1 ---- N Enrollments N ---- 1 Courses
```

## 在终端中运行

初始化：

```powershell
sqlcmd -S localhost -E -C -i "D:\大三上\数据库基础实践\01_初始化数据库.sql"
```

进入交互查询：

```powershell
sqlcmd -S localhost -E -C -d AIBackendPractice
```

进入后输入 SQL，并用单独一行 `GO` 执行：

```sql
SELECT * FROM dbo.Students;
GO
```

输入 `QUIT` 退出。

参数含义：

- `-S localhost`：连接本机 SQL Server。
- `-E`：使用当前 Windows 账户登录，不需要单独输入数据库密码。
- `-C`：信任本机服务器证书。
- `-d`：选择数据库。
- `-i`：运行指定 SQL 文件。

## 第一阶段目标

完成本阶段后，应能独立完成：

- 创建数据库和数据表。
- 理解主键、外键、唯一约束、默认值和检查约束。
- 使用 `SELECT`、`WHERE`、`ORDER BY`、`TOP`、`DISTINCT`。
- 使用 `COUNT`、`AVG`、`MAX`、`MIN`、`GROUP BY`、`HAVING`。
- 使用 `INNER JOIN` 和 `LEFT JOIN` 查询多张表。
- 使用 `INSERT`、`UPDATE`、`DELETE` 修改数据。
- 使用事务和 `ROLLBACK` 安全地试验修改操作。

