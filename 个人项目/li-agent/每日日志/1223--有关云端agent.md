---
维护日期: 2026-12-24
---




这个部分：


测评框架：
**Harbor**



然后使用云服务器进行云端agent测试

测评集：**Terminal-Bench 4.1**
https://www.tbench.ai/



- **纵向扩展** —— 通过模型、上下文管理和 Agent Loop 优化提升智能能力。
- **横向扩展** —— 通过 Harness、Plugin、Skills 和 MCP 扩大业务能力覆盖范围。
- **部署扩展** —— 通过 Server、Worker 和 Sandbox 实现云端化及企业级应用。




| 模块               | 职责                |
| ---------------- | ----------------- |
| `harness`        | 决定当前 Agent 装配哪些能力 |
| `plugin_runtime` | 规定插件如何注册、加载、授权和运行 |
| `builtin`        | 通过插件机制提供官方内置能力    |
| `tools`          | 提供具体工具的执行逻辑       |
| `agent_core`     | 统一调用装配完成的工具       |