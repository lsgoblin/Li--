Agent Harness（智能体运行机制）

Agent Sandbox（隔离执行机制）

Agent Evaluation（智能体能力评估）


权限如何设计

限制 Bash 的权限和资源
本质：给 Agent 建立安全沙箱

如何建立安全沙箱
首先就是部署Docker



三种模式：
Read Only
只读模式：分析代码、理解项目，不允许修改文件。


Workspace Write
工作区模式：允许修改指定项目，限制其他目录和网络访问。
建议默认


Full Access
完整访问模式：使用宿主用户权限，仅在用户明确授权时开启。


模块	负责回答的问题
Permission	有没有权限？
Approval	用户是否同意？
Sandbox	如何强制限制？
Audit	实际做了什么？


Agent安全设计（重点）

自动批准工具与沙箱的区别，与Docker的区别



