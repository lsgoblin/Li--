/*
第 2 步：基础查询与数据修改

建议：每次只选中一个示例执行，先预测结果，再查看实际结果。
*/

USE AIBackendPractice;
GO

-- 1. 查询整张表
SELECT *
FROM dbo.Students;

-- 2. 只查询需要的列，并给结果列起别名
SELECT
    student_no AS 学号,
    student_name AS 姓名,
    age AS 年龄
FROM dbo.Students;

-- 3. WHERE：筛选年龄不小于 20 岁的学生
SELECT student_no, student_name, age
FROM dbo.Students
WHERE age >= 20;

-- 4. AND、IN、BETWEEN、LIKE 和 IS NULL
SELECT *
FROM dbo.Students
WHERE age BETWEEN 19 AND 21
  AND student_no IN ('S001', 'S002', 'S003', 'S004');

SELECT *
FROM dbo.Students
WHERE student_name LIKE N'张%';

SELECT *
FROM dbo.Students
WHERE email IS NULL;

-- 5. ORDER BY 与 TOP：年龄最大的 3 名学生
SELECT TOP (3) student_no, student_name, age
FROM dbo.Students
ORDER BY age DESC, student_no ASC;

-- 6. DISTINCT：查询学生出现在哪些年龄
SELECT DISTINCT age
FROM dbo.Students
ORDER BY age;

-- 7. 聚合函数
SELECT
    COUNT(*) AS student_count,
    MIN(age) AS min_age,
    MAX(age) AS max_age,
    AVG(CAST(age AS DECIMAL(5, 2))) AS average_age
FROM dbo.Students;

-- 8. GROUP BY：统计每个院系的学生人数
SELECT
    d.department_name,
    COUNT(*) AS student_count
FROM dbo.Students AS s
INNER JOIN dbo.Departments AS d
    ON d.department_id = s.department_id
GROUP BY d.department_name
ORDER BY student_count DESC;

-- 9. HAVING：只保留人数不少于 2 的院系
SELECT
    d.department_name,
    COUNT(*) AS student_count
FROM dbo.Students AS s
INNER JOIN dbo.Departments AS d
    ON d.department_id = s.department_id
GROUP BY d.department_name
HAVING COUNT(*) >= 2;

-- 10. INNER JOIN：查询已经选课的学生、课程和成绩
SELECT
    s.student_no,
    s.student_name,
    c.course_name,
    e.score
FROM dbo.Enrollments AS e
INNER JOIN dbo.Students AS s
    ON s.student_id = e.student_id
INNER JOIN dbo.Courses AS c
    ON c.course_id = e.course_id
ORDER BY s.student_no, c.course_name;

-- 11. LEFT JOIN：即使学生没有选课，也保留学生
SELECT
    s.student_no,
    s.student_name,
    c.course_name,
    e.score
FROM dbo.Students AS s
LEFT JOIN dbo.Enrollments AS e
    ON e.student_id = s.student_id
LEFT JOIN dbo.Courses AS c
    ON c.course_id = e.course_id
ORDER BY s.student_no;

-- 12. 统计每门课程的平均分；NULL 成绩不会进入 AVG 计算
SELECT
    c.course_name,
    COUNT(e.score) AS graded_student_count,
    CAST(AVG(e.score) AS DECIMAL(5, 2)) AS average_score
FROM dbo.Courses AS c
LEFT JOIN dbo.Enrollments AS e
    ON e.course_id = c.course_id
GROUP BY c.course_name
ORDER BY average_score DESC;

-- 13. 子查询：查询成绩高于全部已评分记录平均分的选课记录
SELECT
    s.student_name,
    c.course_name,
    e.score
FROM dbo.Enrollments AS e
INNER JOIN dbo.Students AS s
    ON s.student_id = e.student_id
INNER JOIN dbo.Courses AS c
    ON c.course_id = e.course_id
WHERE e.score >
(
    SELECT AVG(score)
    FROM dbo.Enrollments
    WHERE score IS NOT NULL
)
ORDER BY e.score DESC;
GO

/*
14. INSERT、UPDATE、DELETE 与事务

下面的修改位于事务中，最后使用 ROLLBACK 撤销。
因此可以安全地重复练习，不会永久改变示例数据。
*/
BEGIN TRANSACTION;

INSERT INTO dbo.Students
    (student_no, student_name, age, department_id, enrollment_date, email)
VALUES
    ('S999', N'练习学生', 20,
     (SELECT department_id
      FROM dbo.Departments
      WHERE department_name = N'人工智能'),
     '2026-09-01', NULL);

UPDATE dbo.Students
SET age = 21,
    email = 'practice@example.com'
WHERE student_no = 'S999';

SELECT *
FROM dbo.Students
WHERE student_no = 'S999';

DELETE FROM dbo.Students
WHERE student_no = 'S999';

ROLLBACK TRANSACTION;

-- 回滚后应查询不到 S999
SELECT *
FROM dbo.Students
WHERE student_no = 'S999';
GO

/*
练习题：请先自己写，再与上面的示例互相参照。

1. 查询所有学生的姓名和入学日期。
2. 查询年龄等于 19 或 20 岁的学生。
3. 查询没有填写邮箱的学生。
4. 按年龄从大到小查询学生；年龄相同则按学号升序。
5. 查询最高的三个已公布成绩。
6. 统计每个年龄分别有多少名学生。
7. 查询平均分不低于 85 分的课程。
8. 查询“数据库系统”课程的所有学生及成绩。
9. 查询每名学生的平均分，尚无有效成绩的学生也要显示。
10. 查询成绩高于本人平均分的选课记录。
*/

