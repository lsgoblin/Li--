## 有关大模型问题
### 调用大模型的api，比如说调用ds的api，此时会不会出现信息泄露的风险

你的程序
   │
   │ HTTPS
   ▼
DeepSeek API 服务器
   │
   ├─ 接收 Prompt
   ├─ 模型推理
   └─ 返回 Response
   │
   ▼
你的程序

网络中的陌生第三方，比如黑客在你和 DeepSeek API 之间截获数据，那么正常使用 HTTPS/TLS 时，这类风险相对较低，因为传输内容是加密的。但如果你的电脑、中间代理、公司网关、恶意证书或服务器本身被攻破，仍然可能泄露。

大多数大模型 API，包括 DeepSeek 这类接口，通常都是通过 HTTPS 传输，数据一般用 JSON 格式封装。

### DSH相关问题

| | DSH Web | DSH Desktop |
|---|---|---|
| 本质 | 本地 Web 应用 | Web 应用 + Electron 桌面壳 |
| UI 在哪里 | Chrome / Edge 等浏览器 | Electron 自带的 Chromium 窗口 |
| Agent Runtime | 本地 DSH Runtime | 本地 DSH Runtime |
| 后端 | Node.js / DSH | Node.js / DSH |
| 前端 | DSH Web UI | **基本还是同一套 Web UI** |
| 默认访问方式 | `127.0.0.1:3080` | Electron 内部加载应用 |
| Node 环境 | 通常需要自己安装 | Desktop 随安装包携带匹配的 runtime |
| 文件系统能力 | 通过 DSH 后端访问 | DSH 后端 + Desktop 原生桥接能力 |
| 系统集成 | 较弱 | 更新、窗口、系统菜单等更方便 |
| 使用感受 | 像打开一个网站 | 像普通 Windows/macOS 软件 |



### ai助手
用户
  ↓
你的程序
  ↓
整理用户输入
  ↓
调用大模型 API
  ↓
大模型处理
  ↓
API 返回结果
  ↓
你的程序解析
  ↓
展示给用户