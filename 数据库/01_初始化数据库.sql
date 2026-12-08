/*
第 1 步：创建练习数据库、表和示例数据

脚本可以重复运行：
- 数据库和表存在时不会重复创建。
- 示例数据存在时不会重复插入。
*/

USE master;
GO

IF DB_ID(N'AIBackendPractice') IS NULL
BEGIN
    CREATE DATABASE AIBackendPractice;
    PRINT N'已创建数据库 AIBackendPractice。';
END
ELSE
BEGIN
    PRINT N'数据库 AIBackendPractice 已存在。';
END;
GO

USE AIBackendPractice;
GO

SET NOCOUNT ON;
GO

-- 1. 院系表
IF OBJECT_ID(N'dbo.Departments', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Departments
    (
        department_id   INT IDENTITY(1, 1) PRIMARY KEY,
        department_name NVARCHAR(50) NOT NULL UNIQUE,
        created_at      DATETIME2 NOT NULL
            CONSTRAINT DF_Departments_created_at DEFAULT SYSDATETIME()
    );
END;
GO

-- 2. 学生表：department_id 是指向 Departments 的外键
IF OBJECT_ID(N'dbo.Students', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Students
    (
        student_id     INT IDENTITY(1, 1) PRIMARY KEY,
        student_no     VARCHAR(20) NOT NULL UNIQUE,
        student_name   NVARCHAR(50) NOT NULL,
        age            INT NOT NULL
            CONSTRAINT CK_Students_age CHECK (age BETWEEN 15 AND 100),
        department_id  INT NOT NULL,
        enrollment_date DATE NOT NULL,
        email           VARCHAR(100) NULL,
        created_at      DATETIME2 NOT NULL
            CONSTRAINT DF_Students_created_at DEFAULT SYSDATETIME(),
        CONSTRAINT FK_Students_Departments
            FOREIGN KEY (department_id)
            REFERENCES dbo.Departments(department_id)
    );
END;
GO

-- 3. 课程表
IF OBJECT_ID(N'dbo.Courses', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Courses
    (
        course_id   INT IDENTITY(1, 1) PRIMARY KEY,
        course_name NVARCHAR(100) NOT NULL UNIQUE,
        credits     DECIMAL(3, 1) NOT NULL
            CONSTRAINT CK_Courses_credits CHECK (credits > 0),
        created_at  DATETIME2 NOT NULL
            CONSTRAINT DF_Courses_created_at DEFAULT SYSDATETIME()
    );
END;
GO

-- 4. 选课表：联合主键保证同一学生不能重复选择同一门课程
IF OBJECT_ID(N'dbo.Enrollments', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Enrollments
    (
        student_id INT NOT NULL,
        course_id  INT NOT NULL,
        score      DECIMAL(5, 2) NULL
            CONSTRAINT CK_Enrollments_score CHECK (score BETWEEN 0 AND 100),
        enrolled_at DATE NOT NULL
            CONSTRAINT DF_Enrollments_enrolled_at DEFAULT CAST(GETDATE() AS DATE),
        CONSTRAINT PK_Enrollments PRIMARY KEY (student_id, course_id),
        CONSTRAINT FK_Enrollments_Students
            FOREIGN KEY (student_id) REFERENCES dbo.Students(student_id),
        CONSTRAINT FK_Enrollments_Courses
            FOREIGN KEY (course_id) REFERENCES dbo.Courses(course_id)
    );
END;
GO

-- 写入院系示例数据
IF NOT EXISTS (SELECT 1 FROM dbo.Departments)
BEGIN
    INSERT INTO dbo.Departments (department_name)
    VALUES (N'计算机科学与技术'), (N'软件工程'), (N'人工智能');
END;

-- 写入学生示例数据
IF NOT EXISTS (SELECT 1 FROM dbo.Students)
BEGIN
    INSERT INTO dbo.Students
        (student_no, student_name, age, department_id, enrollment_date, email)
    VALUES
        ('S001', N'李明', 20,
         (SELECT department_id FROM dbo.Departments WHERE department_name = N'计算机科学与技术'),
         '2024-09-01', 'liming@example.com'),
        ('S002', N'王芳', 19,
         (SELECT department_id FROM dbo.Departments WHERE department_name = N'软件工程'),
         '2024-09-01', 'wangfang@example.com'),
        ('S003', N'张伟', 21,
         (SELECT department_id FROM dbo.Departments WHERE department_name = N'人工智能'),
         '2023-09-01', NULL),
        ('S004', N'陈晨', 20,
         (SELECT department_id FROM dbo.Departments WHERE department_name = N'计算机科学与技术'),
         '2024-09-01', 'chenchen@example.com'),
        ('S005', N'赵敏', 22,
         (SELECT department_id FROM dbo.Departments WHERE department_name = N'软件工程'),
         '2022-09-01', NULL),
        ('S006', N'周航', 19,
         (SELECT department_id FROM dbo.Departments WHERE department_name = N'人工智能'),
         '2024-09-01', 'zhouhang@example.com');
END;

-- 写入课程示例数据
IF NOT EXISTS (SELECT 1 FROM dbo.Courses)
BEGIN
    INSERT INTO dbo.Courses (course_name, credits)
    VALUES
        (N'数据库系统', 4.0),
        (N'操作系统', 4.0),
        (N'计算机网络', 3.5),
        (N'人工智能导论', 3.0);
END;

-- 写入选课与成绩示例数据
IF NOT EXISTS (SELECT 1 FROM dbo.Enrollments)
BEGIN
    INSERT INTO dbo.Enrollments (student_id, course_id, score, enrolled_at)
    VALUES
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S001'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'数据库系统'), 92, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S001'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'操作系统'), 88, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S002'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'数据库系统'), 85, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S002'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'计算机网络'), 91, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S003'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'人工智能导论'), 95, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S003'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'数据库系统'), 89, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S004'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'操作系统'), 76, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S004'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'计算机网络'), 82, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S005'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'数据库系统'), 68, '2026-02-23'),
        ((SELECT student_id FROM dbo.Students WHERE student_no = 'S006'),
         (SELECT course_id FROM dbo.Courses WHERE course_name = N'人工智能导论'), NULL, '2026-09-01');
END;
GO

-- 初始化结果检查
SELECT N'Departments' AS table_name, COUNT(*) AS row_count FROM dbo.Departments
UNION ALL
SELECT N'Students', COUNT(*) FROM dbo.Students
UNION ALL
SELECT N'Courses', COUNT(*) FROM dbo.Courses
UNION ALL
SELECT N'Enrollments', COUNT(*) FROM dbo.Enrollments;
GO

