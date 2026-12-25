
把一次工作里的经验，变成下次能自动生效的东西。核心判断只有一条：大部分经验不该写成 skill。

这篇是 [[ai-coding方法论]] 第八节的展开，补的是那一节没回答的问题：什么值得提炼、提炼成什么形态、怎么证明它有用。

## 一、先问该提炼成什么形态

同样的经验有五种装法，越靠前越强。这个顺序来自 pstack 的 `correct`（[[poteto-pstack/pstack/skills/correct/SKILL|pstack /correct]]）：

1. **用架构消除它。** 每块状态只有一个所有者，每件事只有一种受支持的做法。删掉旧做法和死代码，让错误的写法根本写不出来。
2. **用类型强制它。** 让坏状态无法表示，编译不过。
3. **加 lint 或 CI 检查。** 报错信息里直接点名该改用什么。
4. **写测试。** 断言使用者能观察到的行为。
5. **写文档或 agent 规则。**

关键判断在最后一条：agent 跳过文档时，什么也不会失败。所以文档是最弱的一层，只在需要判断、前面四层都装不下的时候才用。

`principle-encode-lessons-in-structure`（[[poteto-pstack/pstack/skills/principle-encode-lessons-in-structure/SKILL|pstack /principle-encode-lessons-in-structure]]）给了一个触发条件：同一条指令你写到第二次，就该把它变成结构。推论更硬，如果修复是结构性的，就只用结构性修复，写在文档里的提醒只是症状。

`no-prose`（[[poteto-pstack/pstack/skills/no-prose/SKILL|pstack /no-prose]]）把这件事做成了审计流程。它逐条判断 agent 能看到的文字：是复述代码、可机械强制、还是不可还原的判断。前两类转成代码或检查，然后删掉被替换的文字，绝不在检查旁边留一份重复的说明。

所以 skill 该装什么，答案很窄：**需要判断、无法编码的东西**。

## 二、什么算可提炼的经验

`reflect`（[[poteto-pstack/pstack/skills/reflect/SKILL|pstack /reflect]]）给了三个条件，全满足才留：

- 六个月后仍然成立
- 会改变未来 agent 的行为
- 能落到某个具体的 skill 上，而不是再写一篇散文

反过来，这些东西一律丢掉：一次性的结论、会漂移的细节（SHA、版本号、计数）。

`automate-me`（[[poteto-pstack/pstack/skills/automate-me/SKILL|pstack /automate-me]]）有一条护栏最容易被违反：

> 不要过拟合单次对话。只说过一次、另一次又被否定的偏好是噪声。要多实例才可固化。

它给的操作办法是切样本交叉核对。在 2 个以上时间切片里都出现的模式算高置信，孤立信号直接丢。一次会话里冒出来的“经验”，大部分属于孤立信号。

## 三、材料从哪来

还是 `reflect` 那张清单，五类：

- 你纠正过它的地方。这一类价值最高，因为你亲口说了它错。
- 它自己摸索出来的命令和怪癖。说明环境里缺一个说明。
- 你提供了、它本可自己拿到的背景。说明那份背景放错了位置。
- 被跳过的检查，或者从没在真实产物上跑过的检查。
- 本该触发却没触发的技能。这类不改正文，改 `description`。

第五类值得单独说。技能不触发，多半是 `description` 写成了泛化词。`automate-me` 的写法要求 description 里写触发条件，比如用名字加斜杠命令触发，而不是“write code”“review PR”这种谁都能套的短语。

## 四、写成什么样子

`automate-me` 的护栏可以直接抄，五条：

- **引用，不要内联。** 依赖别的技能就用路径引用，不要粘贴摘录。
- **章节保持最少。** 只有你在那处有具体且非默认的规则时才加。“沟通清晰”不是一章。“短段落。比较选项时用表格。只在条目真正并列时用列表。”是。
- **不要耍聪明。** 复述别的技能、发明比喻、为 agent 写诗，只有成本没有收益。
- **不要强行对称。** 流程上没有值得写的规则，就整节跳过。
- **命名用通用称呼。** 祈使句里写“the user”，不要用作者自己的名字。

还有一条属于组织层面，来自 `no-prose`：始终启用的根文件（`AGENTS.md`、`CLAUDE.md`）要缩到最小，只留检查抓不到的幸存项。任务特定的判断放进按需加载的技能，或者按路径限定的规则。不要把什么都塞进根文件。

frontmatter 上默认 `disable-model-invocation: true`，除非你确实要它每轮都生效。

## 五、怎么证明它有用

这是最容易跳过的一步。你自己那四条（简化设计、丰富素材、可复现、以结果验证）管的是 skill 的质量，`no-prose` 的盲化消融管的是另一个问题：**它到底有没有价值**。

做法是这样的：

1. 挑一两个有代表性的真实任务，每个都有客观评分标准和自动化探针。
2. 跑之前先写下剪枝规则。比如“除非大文本集的中位数比小集至少高 2 分且没有探针回归，否则丢掉大文本集”。
3. 每个条件跑 3 次全新的独立重复，条件之间只在被测文字上有差别。
   - A 有全套指令和技能
   - B 只有领域相关指令
   - C 只有最小根指令，零技能
4. 审计原始记录，看实际打开了哪些文件，有没有跨条件读取历史、兄弟分支这类泄漏。
5. 盲化后打分。剥掉分支名、提交号、agent 备注，用另一厂商的模型评判。

结论往往不客气：你写的 skill 很可能测不出差别。预注册规则就是为了防你在结果出来之后替自己找理由。

## 六、反模式

- 把 lint 能做的事写成文档
- 一次会话就固化，把噪声当规律
- 复述已有技能的内容
- 为了凑满章节做对称结构
- 写比喻和诗意文字，对 agent 是纯开销
- description 用泛化词，永远不触发
- 消融没通过，还留着找理由

还有一条来自 `no-prose`，值得单独记：不要凭臆测删运维、运行时、安全类的规则。代码里看不见的约束，删错了要出事，等真正的强制手段存在并验证过再动。

## 七、我原来的四条

拿 PPT 改进的 skill 举例，这四条讲的是怎么算好：

1. 简化设计。删掉冗余的架构和任务流程，保证文档之间不打架。
2. 丰富素材。扩充素材库和 layout，覆盖不同场景，别指望少量固定模板。
3. 可复现。别人给一张参考图和一个模板，就能稳定产出同样的东西。
4. 以结果验证。用真实任务检验，不拿文档完整度当标准。

目标是轻量、素材丰富、可复现、可泛化。换个人拿同样的输入，能得到同样的输出。

这四条和上面的框架不冲突，但层级不同。它们管“写得好不好”，`no-prose` 管“该不该写”。

## 八、对应的原文

- [[poteto-pstack/pstack/skills/correct/SKILL|pstack /correct]]：五种装法的强弱顺序，以及“文档是最后一层”
- [[poteto-pstack/pstack/skills/principle-encode-lessons-in-structure/SKILL|pstack /principle-encode-lessons-in-structure]]：写到第二次就编码成结构
- [[poteto-pstack/pstack/skills/no-prose/SKILL|pstack /no-prose]]：审计 agent 文字，盲化消融，运维规则别乱删
- [[poteto-pstack/pstack/skills/reflect/SKILL|pstack /reflect]]：三条件准入，五类材料来源
- [[poteto-pstack/pstack/skills/automate-me/SKILL|pstack /automate-me]]：五条护栏，反过拟合，description 写法
- [[poteto-pstack/pstack/skills/poteto-mode/SKILL|pstack /poteto-mode]]：技能在整套流程里的位置
- [[poteto-pstack/pstack/skills/poteto-help/SKILL|pstack /poteto-help]]：任务到技能的路由表

另外两份配套文档不在 skills 目录里：

- `poteto-pstack/pstack/skills/poteto-help/references/prompting.md`：怎么措辞，放进什么、拿掉什么
- `poteto-pstack/pstack/skills/poteto-help/references/recipes.md`：可直接抄的提示词
