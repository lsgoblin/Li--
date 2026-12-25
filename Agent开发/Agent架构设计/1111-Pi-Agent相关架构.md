pi-agent的核心：


## 核心架构：
极简

可扩展：
```
给我的coding-agent的启示，架构极简可装卸
我的coding-agent可以做什么类型的扩展：
比如说是
上下文的压缩
MCP以及外部工具
子agent编排
UI以及人机交互
代码质量回环
记忆持久化
```

在源码中一共有三个包：
agent 这个部分只负责维护一个智能体的循环
ai 这个部分主要是做模型调用的接口
coding-agent 这个部分才是编程部分的核心业务场景

![alt text](_images/Pi-Agent/image.png)

模型调用两种不同的非agent形式：
1.单轮调用，
2.workflow
![alt text](_images/Pi-Agent/image-1.png)

最大的特点就是
## 为什么易于二次开发
设计理念：精简，按需扩展

本身的harness架构就比较精简，随着模型的能力越来越来强，可能之后的harness有些可能就用不上了，这样就可以去避免些不必要的重建
还有一点就是接入的粒度比较细


三种接入的方式：
SDK集成
Extension扩展  ： 使用扩展
混合使用



SDK集成部分：
提供了三种不同的API

pi-ai 复用了pi与不同大模型通信的能力，但是不去调用agent-loop

pi-agent-core 这个部分则是在原有基础的基础上可以调用工具等

pi-coding-agent 这个部分则在原有的基础上添加了对话历史记录的保存还有持久化对话的功能，压缩上下文，可扩展


