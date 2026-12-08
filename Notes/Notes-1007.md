# 刷题插件构建

## 项目目标

```

开发一个嵌入 VS Code 的综合刷题插件，支持：

- LeetCode 模式
- ACM 模式
- AI Coding 项目题
- 本地运行、测试，后续支持在线提交

## 技术栈

```text
TypeScript
+ Node.js
+ VS Code Extension API
```

暂时不需要 React/Vue。

## 核心架构

```text
ProblemProvider
→ 题目从哪里来

ProblemMode
→ LeetCode / ACM / AI Coding

LanguageExecutor
→ C++ / Python / Java
```

## 不同模式

```text
LeetCode
→ 用户写 Solution
→ 插件补 main、头文件、ListNode/TreeNode

ACM
→ 用户自己写 main
→ stdin/stdout 判题

AI Coding
→ 修改项目代码
→ pytest / npm test / JUnit 等判题
```

## 第一版 MVP

先实现：

```text
VS Code 侧边栏
→ 选择题目
→ 创建代码文件
→ C++ 本地编译
→ Test Case
→ AC / WA / CE / RE
```

后续再增加：

```text
LeetCode 在线题库
在线 Submit
Python / Java
AI 辅助
```

最终定位：

> 一个集 LeetCode、ACM 和 AI Coding 于一体的 VS Code 编程训练插件。



## 不同agent协作

同一对话中的子 Agent：属于同一个协作 Session，但不共用一个 Context Window；它们各自拥有独立上下文，由主 Agent选择性传递信息并汇总结果。



## 每日项目分享

Promptfoo



## 论文导读

RAG论文

## 日常疑问
Node.js 和 Next.js 不是同一层级的东西

| | Node.js | Next.js |
|---|---|---|
| 本质 | JavaScript 运行环境 | React 全栈 Web 框架 |
| 主要用途 | 运行后端 JavaScript | 开发网站 / Web 应用 |
| 是否是前端框架 | 不是 | 是，但也支持后端 |
| 和 React 的关系 | 没有直接依赖 | 基于 React |
| 常见用途 | API、服务器、脚本、开发工具 | 官网、博客、管理后台、Web 产品 |
