
# 开发规则

## 沟通风格

- 回答保持简短
- commit、issue、PR 评论或代码中不使用 emoji
- 不要空话或热情过头的填充语（例如写 "Thanks @user"，不要写 "Thanks so much @user!"）
- 只写技术性表述，直接了当
- 使用简洁、清晰、简单的语言。不可避免的术语在使用前先定义。
- 解释非平凡的设计和问题时按这个顺序：问题、具体例子或简短推演、解决方案。说明为什么该方案是必要的，并把它与可选的额外复杂度区分开。
- 优先给出具体行为和小的示例说明，而不是抽象总结、密集术语或未加解释的改动清单。
- 用户提问时，先回答问题，再做修改或运行实现类命令。
- 回应用户的反馈或分析时，先明确表示同意或不同意，再说明你改了什么。

## 代码质量

- 在大范围改动前、在编辑尚未完整查看过的文件前、以及被要求调查或审计时，完整阅读文件。大范围改动不要依赖搜索片段。
- 在推荐修复方案前，先看同类实现（其他 adapter、provider、command）如何处理同一问题，并遵循该模式。如果偏离，说明原因。
- 非绝对必要不使用 `any`。
- 不要用 `in` 来区分类型联合的成员（`"report" in entry`）：改用标签联合（一个 `kind` 字段）并对标签做 switch。`in` 只用于信任边界处类型未知的值（线上输入、文件、Node 错误）、特性探测，以及那些需要升版本才能改动的已存储或冻结的线格式（此时要写注释说明）。
- 不要对 TypeScript 已保证类型的值做运行时检查（不要对已标注类型的参数、已标注类型的回调结果或已标注声明使用 `typeof`/`instanceof`/`Array.isArray`/形状守卫）。只在既定的信任边界处校验（线上输入、经 schema 校验的参数和实参）。
- 永远不要通过序列化来比较值（`JSON.stringify`、规范化 JSON、拼接文本键）：每次比较都会分配内存，即使没有任何变化。值共享时按身份比较，否则逐字段比较（一组名称：大小相同且每个名称都在对方中）。如果文本键不可避免（作为 `Map` 的键），只构建一次并保留。
- 只有一个调用点的单行辅助函数直接内联。
- 查 node_modules 确认外部 API 的类型；不要猜。
- **禁止内联 import**（`await import()`、`import("pkg").Type`、动态类型 import）。只用顶层 import。
- 在 `packages/coding-agent` 中，通过 `src/config.ts` 里的辅助函数解析包内资源。不要直接用 `__dirname`；这些辅助函数兼顾源码检出、npm 安装和独立二进制三种情况。
- 不要为了修复过时依赖导致的类型错误而删除或降级代码；应升级该依赖。
- 在根配置检查的代码中（`packages/*/src`、`packages/*/test`、`packages/coding-agent/examples`）只使用可擦除的 TypeScript 语法（Node strip-only 模式）：不用参数属性、`enum`、`namespace`/`module`、`import =`、`export =` 或其他需要 JS 产物的构造。改用显式字段加构造函数赋值。
- 删除看起来是有意为之的功能或代码前，一定先询问。
- 除非用户要求，否则不要保留向后兼容。
- 不要把按键检查硬编码（例如 `matchesKey(keyData, "ctrl+x")`）。把默认值加到 `TUI_KEYBINDINGS`（`packages/tui`）或 `APP_KEYBINDINGS`（`packages/coding-agent`）中，使其保持可配置。
- 不要直接修改 `packages/ai/src/models.generated.ts`；应改为修改 `packages/ai/catalog/` 中的 catalog 定义（见其 README），然后重新生成。附带产生的 `models.generated.ts` diff 总是可以接受，即使重新生成时包含了无关的上游模型元数据变化。`packages/ai/src/providers/data/` 中生成的模型数据已被 gitignore：永远不要 stage 它，也不要去 git 历史里找它。

## Chord v2 代码风格

适用于 Chord v2（`packages/chord/src/`）及其测试，无论是编写还是评审。范本是 pi-durable 的源码。

- 文件：一个文件一个概念，并以该概念命名；不要只有一个辅助函数的文件，不要杂糅文件。首行：说明该文件用途的注释。顺序：imports、导出的类型、然后是公开入口，其辅助函数按使用顺序排在下面；常量紧贴其第一个使用者上方。顶层声明之间空一行。按概念拆分文件，绝不按体量拆分：一个概念可以占很长的文件（到约 1,000 行也没问题）；一个文件里出现第二个概念才是拆分的理由。
- 函数：每个导出都有一行文档注释说明它做什么或保证什么。行内注释只解释不明显的"为什么"（开销、竞态、已定的规则），绝不解释下一行在做什么。函数要短且只做一件事（约 40 行就需要理由；对标签联合做一次 `switch` 是可以的）。不要用布尔标志参数来切换行为：改用两个函数或一个标签值。绝不重复写同样的几行。上下文参数放最后：必填参数，然后 `context`/`ctx`（始终必填，与 Durable 一致；只在错误上报路径上可选），最后是可选参数。
- 类型与检查：每个状态和结果都用标签联合。只有在 TypeScript 无法表达某个已定不变式时才用类型断言，每个断言附简短原因。任何保留的运行时检查都要说明它服务的信任边界（线上输入、经 schema 校验的参数和实参、类型无法表达的声明策略）。同主机内的值就是普通数据，按约定不可变：绝不为了强制这一点而复制、冻结或遍历它们；只有在某个决策要求时才冻结 Chord 自有的元数据。不要针对损坏的 adapter、调用方或我们自己的模块写防御性代码。
- 开销与内存：热路径上不做决策未要求的工作（遍历、复制、编译、每次调用分配）。做计数工作的函数通过自己的 context 计数；调用点不为别人计数。缓存是按其所有者作键的 `WeakMap`，每个都配 GC 测试；不要模块级强引用缓存。
- 命名与 API：使用设计中的词汇（`params`、`binding`、`principal key`），不造同义词；使用已定的 `ChordError` 错误码和原因。只导出后续层或应用需要的东西。不要开发模式或测试模式，不要未被要求的选项。
- 测试：每个源文件对应一个测试文件，每个机制一个 `describe`，逐条覆盖该层规格里的测试清单；开销守卫通过内存遥测 adapter 完成；每个缓存和 binding 都要有 GC 测试。每个切片还要在 `packages/chord/test/examples/NN-topic.ts` 中新增一个或多个可运行示例，每个示例一个主题，跨切片连续编号，写成供 Chord 用户参考的文档（沿用 Durable 的 `test/examples/` 格式：文件头说明展示内容和运行方式、带注释的步骤、打印结果）。
- 切片：Chord v2 按垂直切片构建（`packages/chord/docs/slices.md`）。实现者和评审者要完整阅读切片规格、`slices.md` 中的功能地图以及 `packages/chord/docs/design.md` 全文，并对照这三份文档检查工作；切片规格引用设计章节只是为了定位，不是阅读范围的限制。
- 遗留工作：留给后续切片的内容，要在同一次改动中写入 `packages/chord/docs/slices.md` 中该切片下的 "Carry-over" 小节；某个切片的规格和实现必须包含其小节里的每一条。
- 汇报前：像陌生人一样把每个改动过的文件从上到下重读一遍；每个文件都应无需来回跳转即可理解。然后运行 `npm run check` 和该层的测试。

## 评审

- 当评审者（子 agent 或其他会话）在其他评审还在进行时给出报告，不要零散地总结或转述他们的发现。等所有报告都到齐后，再给出一份覆盖全部发现的统一报告。

## 命令

- 代码改动（非文档）之后：运行 `npm run check`（输出完整，不要截断尾部）。提交前修掉所有 error、warning 和 info。它不跑测试。
- `apps/p2` 不在根检查和根测试范围内。改动 p2 之后还要运行 `cd apps/p2 && npm run check`；p2 的测试套件是 `cd apps/p2 && npm test`（TUI 测试需要 Node 26，浏览器测试需要 `CHROMIUM_BIN`）。
- 源码检出中没有 pi-env daemon 二进制：在运行 p2 或其文件补全测试之前，先用 `npm --prefix packages/env run build:daemon`（Cargo）构建，改动 `packages/env/daemon` 之后再构建一次。没有它，本地会话就没有 `@` 文件补全。
- 凡是需要构建产物（`dist/`）的场景都要先运行 `npm run build`：导入已构建包的测试或 benchmark、Durable 的 workerd 套件。Chord 和 Durable 的完整套件都需要它：Chord 中启动 Node 进程或用 esbuild 打包的测试会从 `dist/` 加载 workspace 包（其余测试按其 vitest 配置从源码运行），而 Durable 导入 pi-ai 的 `utils/*`，这些没有源码导出。绝不要用它来做类型检查或 lint：那是 `npm run check`，首选检查方式。
- 除非用户要求，绝不运行 `npm test`。
- 绝不要直接运行完整 vitest 套件：当存在 endpoint/auth 环境变量时，它会激活 e2e 测试。要跑所有非 e2e 测试，在仓库根目录运行 `./test.sh`，它只跑 `packages/*`。否则在包根目录运行特定测试：
  - Vitest：`node "$(git rev-parse --show-toplevel)/node_modules/vitest/dist/cli.js" --run test/specific.test.ts`
  - `packages/tui`（`node:test`）：`node --test test/specific.test.ts`
- 如果你新建或修改了测试文件，运行它并反复迭代测试或实现，直到通过。
- 对于 `packages/coding-agent/test/suite/`，使用 `test/suite/harness.ts` 加 faux provider。不要用真实 provider 的 API、密钥或付费 token。
- 为修复 GitHub issue 添加回归测试时，在测试旁加注释写明 issue 编号。
- 临时脚本要 `write` 到临时文件（例如 `/tmp`），运行，按需修改，完成后删除。不要把多行脚本嵌在 `bash` 命令里。
- 除非用户要求，绝不 commit。

## 依赖与安装安全

- 把 npm 依赖和 lockfile 变更当作需要评审的代码。直接来自 registry 的依赖（包括内部 workspace 依赖）固定为精确版本。
- 更新 `undici` 时，必须阅读目标版本的 changelog/release notes，并在应用更新前评估是否有改动可能影响功能。
- 本地安装/更新用 `npm install --ignore-scripts`；干净/CI 风格用 `npm ci --ignore-scripts`。除非用户要求，不要运行生命周期脚本。
- 如果依赖元数据变化，用 `npm install --package-lock-only --ignore-scripts` 刷新 `package-lock.json`。
- 如果 `packages/coding-agent/install-lock/` 需要重新生成，运行 `node scripts/generate-coding-agent-install-lock.mjs`（用 `--check` 或 `npm run check` 验证）。带生命周期脚本的新依赖需要评审，并在该脚本中显式加入 allowlist 条目；绝不要悄悄添加。
- 除非设置 `PI_ALLOW_LOCKFILE_CHANGE=1`，pre-commit 会阻止提交 lockfile 改动。除非用户希望提交 lockfile 变更，不要绕过它。

## Git

同一 cwd 下可能同时运行多个 pi 会话，各自修改不同文件。触及你改动之外未暂存、已暂存或未跟踪文件的 git 操作，会踩坏其他会话的工作。遵循以下规则：

提交：

- 只提交你在本次会话中改动过的文件。
- 显式指定路径暂存（`git add <path1> <path2>`）；绝不用 `git add -A` / `git add .`。
- 提交前运行 `git status`，确认你只暂存了自己的文件。
- `packages/ai/src/models.generated.ts` 可以随时连同你的文件一起提交。
- 提交信息格式：`{feat,fix,docs}[(ai,tui,agent,coding-agent)]: <commit message>`（可选多行）。信息要有信息量且简洁。

绝不运行（会破坏其他 agent 的工作或绕过检查）：

- `git reset --hard`、`git checkout .`、`git clean -fd`、`git stash`、`git add -A`、`git add .`、`git commit --no-verify`。

如果发生 rebase 冲突：

- 只在你修改过的文件中解决冲突。
- 如果冲突出现在你未修改的文件中，中止并询问用户。
- 绝不 force push。

## Issue 与 PR

贡献者准入（自动关闭流程、`lgtm`/`lgtmi`、质量门槛）见 `CONTRIBUTING.md`。

评审 PR 时：

- 除非用户明确要求，不要运行 `gh pr checkout`、`git switch`，或以其他方式把工作区切到 PR 分支。
- 用 `gh pr view`、`gh pr diff`、`gh api`，以及针对已 fetch 的 ref 在本地跑 `git show`/`git diff` 来查看 PR 元数据、commit 和补丁，不切换分支。
- 如果需要 PR 中的文件内容，抓取/读取到临时文件，或用 `git show <ref>:<path>`，不切换分支。

创建 issue 时：

- 为受影响的包添加 `pkg:*` 标签（`pkg:agent`、`pkg:ai`、`pkg:coding-agent`、`pkg:tui`）；适用几个就加几个。

发布 issue/PR 评论时：

- 把评论写入临时文件，用 `gh issue/pr comment --body-file` 发布（绝不用 `--body` 传多行 markdown）。
- 评论保持简洁、技术化，并使用用户的语气。
- 每条 AI 发布的评论结尾都要加上发起提示词所指定的 AI 生成声明行（例如 `This comment is AI-generated by `/wr``）。

通过 commit 关闭 issue 时：

- 在信息中包含 `fixes #<number>` 或 `closes #<number>`，以便合并时自动关闭。多个 issue 时每个 issue 重复关键字（`closes #1, closes #2`）；共用关键字（`closes #1, #2`）只会关闭第一个。

## 编写 p2 插件代码

在编写或评审 `apps/p2` 中的插件代码（server 和 worker facet、contract、store）之前，完整阅读并遵循 [apps/p2/docs/plugin-practices.md](apps/p2/docs/plugin-practices.md)。

## 开发 p4

p4 相关工作（`apps/p4`：其基础、插件、文档）从阅读 [apps/p4/docs/README.md](apps/p4/docs/README.md) 开始，然后按顺序完整阅读它给出的、针对你角色的阅读路径。遵循这些文档。

## 构建 p2 的 Web UI

构建或修改 p2 的 Web UI（`apps/p2`）时，加载并遵循 [.pi/skills/p2-ui.md](.pi/skills/p2-ui.md)。

## 用 tmux 测试 pi 交互模式

测试 pi 的交互模式时，加载并遵循 [.pi/skills/interactive-testing.md](.pi/skills/interactive-testing.md)。

## Changelog

位置：`packages/*/CHANGELOG.md`（每个包一个）。

`## [Unreleased]` 下的分节：`### Breaking Changes`（需要迁移的 API 变更）、`### Added`、`### Changed`、`### Fixed`、`### Removed`。

规则：

- 所有新条目都写到 `## [Unreleased]` 下。先完整阅读该节，再追加到已有子节；绝不重复创建子节。
- 已发布的版本节（例如 `## [0.12.2]`）不可修改；绝不改动它们。
- 当工作面向 `main` 以外的分支时，不要创建 changelog 条目。

署名：

- 内部（来自 issue）：`Fixed foo bar ([#123](https://github.com/earendil-works/pi/issues/123))`
- 外部贡献：`Added feature X ([#456](https://github.com/earendil-works/pi/pull/456) by [@username](https://github.com/username))`

## 发布

准备发布、发布、验证或恢复时，加载并遵循 [.pi/skills/release.md](.pi/skills/release.md)。

## 用户覆盖

如果用户的指令与本文档中的任何规则冲突，在执行前先请求明确确认。确认之后才执行他们的指令。