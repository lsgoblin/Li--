---
维护日期: 2026-12-09
---

# 第 1 天：Python 语法与工具执行笔记

整理日期：2026-10-29  
项目：`D:\test\coding-agent`  
依据：第一天学习中实际提出的问题、遇到的报错，以及整理时读取到的项目代码。  
版本背景：你提供的测试输出使用 Python 3.13.5；涉及类型注解的说明以 Python 3.13 为背景。

这份笔记围绕你的疑问展开。先理解函数与对象，再看工具组装、异步执行和命令结果，最后复盘测试与报错。部分代码为方便学习而展开，不是要求直接替换项目源文件。

## 1. 先分清：定义、调用、返回、打印

这四件事是今天最重要的基础。

```python
def add(a, b):          # 定义函数：描述以后要执行的操作
    return a + b       # 返回结果：交给调用者

result = add(2, 3)     # 调用函数，并接收返回值
print(result)          # 打印结果：显示到终端
```

输出：

```text
5
```

### 1.1 定义函数，不会自动执行函数体

```python
def say_hello():
    print("你好")
```

如果文件只有这些代码，直接运行文件不会输出“你好”。需要调用：

```python
say_hello()
```

所以，“文件运行成功”和“文件里的函数执行成功”是两回事。这也是你点击编辑器运行箭头后，测试没有报错、也没有打印的原因。

### 1.2 `return` 会立即结束当前函数

```python
def check_number(number):
    if number < 0:
        return "拒绝"

    return "允许"
```

如果执行了第一个 `return`，就不会再执行后面的代码。

### 1.3 返回值不会自动显示

```python
result = add(2, 3)
```

这句只是把 `5` 保存到 `result`。要看到结果，需要：

```python
print(result)
```

对应到你的工具：

```python
result = await tool.execute(...)
print(result.content)
```

上面的异步调用写在异步函数内；其中 `...` 表示省略的实际参数。

## 2. 看懂函数定义、参数和类型注解

项目示例：

```python
def check_command(self, command: str) -> Decision:
    ...
```

| 写法 | 含义 |
|---|---|
| `def` | 定义普通函数 |
| `check_command` | 函数名 |
| `self` | 调用这个方法的当前对象 |
| `command` | 传入的参数 |
| `: str` | 参数类型提示：字符串 |
| `-> Decision` | 返回值类型提示 |
| 最后的 `:` | 后面缩进的代码属于这个函数 |

去掉类型注解后，主要执行逻辑不变：

```python
def check_command(self, command):
    ...
```

类型注解通常不会让 Python 自动检查类型。真正的运行时检查需要代码，例如：

```python
if not isinstance(command, str):
    return Decision.DENY
```

### 2.1 `self` 是什么

```python
policy = SafetyPolicy(workspace_root="D:/test/coding-agent")
decision = policy.check_command("python --version")
```

调用 `policy.check_command(...)` 时，Python 会自动把 `policy` 作为 `self` 传进去。

方法里的：

```python
self.workspace_root
```

就是访问这个对象保存的工作区路径。

### 2.2 默认参数

```python
def read_file(path, offset=1, limit=400):
    ...
```

只传 `path` 时，`offset` 使用 `1`，`limit` 使用 `400`。调用者也可以提供其他值。

### 2.3 参数列表中单独的 `*`

```python
async def execute(path, offset=1, limit=400, *, workspace_root):
    ...
```

`*` 后面的参数必须写出参数名：

```python
execute("hello.txt", workspace_root="D:/test/coding-agent")
```

不能把工作区直接写成第四个位置参数：

```python
# 错误示例
execute("hello.txt", 1, 400, "D:/test/coding-agent")
```

这里展示的是传参方式；异步函数还需要通过 `await` 或调度器运行。

## 3. 点号、对象、属性与函数引用

你的疑问：`READ.execute` 是不是把对象中的参数调用出来？

更准确的说法：**点号用于访问对象的属性；括号用于调用可调用对象。**

```python
READ.name       # 取出工具名称
READ.execute    # 取出 execute 属性保存的函数
```

对比：

```python
READ.execute       # 函数本身，没有调用
READ.execute(...)  # 调用函数
```

区分两个概念：

| 概念 | 项目中的例子 |
|---|---|
| 对象的属性 | `READ.name`、`READ.execute` |
| 函数的参数 | `path`、`offset`、`workspace_root` |

`asyncio.to_thread` 中的点号也是访问名称，但 `asyncio` 是模块，`to_thread` 是模块提供的函数。它不只用于普通实例对象。

### 3.1 函数可以像其他值一样传递

```python
def say_hello(name):
    return "你好，" + name

action = say_hello
print(action("小明"))
```

输出：

```text
你好，小明
```

也可以把函数传给另一个函数：

```python
def run_function(func, name):
    return func(name)

result = run_function(say_hello, "小明")
```

这里传进去的是 `say_hello` 函数本身，由 `run_function` 再调用它。

## 4. `Tool(...)`：把功能包装成工具对象

你多次问到的代码形式：

```python
EDIT = Tool(
    name="edit",
    description="在文件中替换唯一匹配的文本。",
    parameters=SCHEMA,
    execute=execute,
)
```

`Tool` 是项目定义的数据类，`Tool(...)` 创建一个工具对象，保存到变量 `EDIT`。

| 字段 | 保存的内容 |
|---|---|
| `name` | 工具名，程序通过名字查找它 |
| `description` | 用途说明，帮助模型理解工具 |
| `parameters` | 参数的结构说明 |
| `execute` | 真正负责执行操作的函数 |

### 4.1 `execute=execute` 左右不同

```python
execute=execute
# 左边：Tool 接受的参数名称
# 右边：前面定义的函数
```

如果右边的函数改名为 `edit_file`，就更容易看清楚：

```python
EDIT = Tool(
    name="edit",
    description="编辑文件",
    parameters=SCHEMA,
    execute=edit_file,
)
```

创建 `EDIT` 时只保存函数，没有修改文件。之后调用 `EDIT.execute(...)`，才开始执行。

`READ`、`EDIT`、`BASH` 都使用同一种结构，所以程序可以用统一方式管理三个工具。

### 4.2 `SCHEMA` 是参数说明

```python
SCHEMA = {
    "type": "object",
    "properties": {
        "path": {"type": "string"},
        "offset": {"type": "integer", "default": 1},
    },
    "required": ["path"],
}
```

它是一个字典，描述工具接受什么参数、哪些必填。

注意：这份字典本身不会读取文件，也不会自动执行 Python 参数检查。字典中的 `default` 是说明信息；函数定义中的 `offset=1` 才直接提供 Python 调用时的默认值。

### 4.3 `@dataclass` 与这些对象的关系

项目中的 `Tool`、`ToolResult`、`SafetyPolicy` 使用了 `@dataclass`。

初学时可以理解为：它会根据类中声明的字段，自动生成初始化等常用代码，方便写成：

```python
ToolResult(True, "执行成功")
SafetyPolicy(workspace_root="D:/test/coding-agent")
```

它不是函数执行器；创建数据类对象本身不会运行工具保存的执行函数。

## 5. `registry.py`：登记工具，并预填工作区

`build_default_registry()` 返回一个工具登记表。登记表内部主要用字典保存工具，可以理解为：

```text
"read" → 读取工具对象
"edit" → 编辑工具对象
"bash" → 命令工具对象
```

```python
registry = build_default_registry("D:/test/coding-agent")
read_tool = registry.get("read")
```

### 5.1 `partial()` 预填了哪个参数

```python
bound_execute = partial(
    READ.execute,
    workspace_root=workspace_root,
)
```

含义：把读取函数交给 `partial()`，提前填好它的 `workspace_root` 参数。

假设外层函数收到：

```python
workspace_root = "D:/test/coding-agent"
```

那么上面的代码相当于：

```python
bound_execute = partial(
    READ.execute,
    workspace_root="D:/test/coding-agent",
)
```

在异步函数中，之后调用：

```python
result = await bound_execute(path="hello.txt")
```

相当于为原函数提供了：

```python
result = await READ.execute(
    path="hello.txt",
    workspace_root="D:/test/coding-agent",
)
```

| 参数 | 从哪里来 |
|---|---|
| `path` | 调用时提供 |
| `offset`、`limit` | 不提供时使用原函数默认值 |
| `workspace_root` | `partial()` 提前提供 |

预填不等于强制锁定；对于这种关键字预填，调用者仍可显式传入同名参数覆盖它。`partial()` 是传参便利工具，本身不是权限隔离措施。

### 5.2 `replace()` 创建一个修改了字段的新工具

```python
bound_read = replace(
    READ,
    execute=bound_execute,
)
```

根据已有的 `READ` 创建新对象，其余字段沿用，`execute` 换成预填工作区后的版本。原来的 `READ` 不被修改。

更直白的表达是：

```python
bound_read = Tool(
    name=READ.name,
    description=READ.description,
    parameters=READ.parameters,
    execute=bound_execute,
)
```

### 5.3 注册必须用预填后的对象

曾经的问题是：创建了 `bound_read`，却注册了原始 `READ`。

```python
# 当时的错误写法
for tool in (READ, EDIT, BASH):
    registry.register(tool)
```

登记后调用工具时，工作区没有自动补上，因此报缺少 `workspace_root`。

整理时，你的代码已经为三个工具都创建了绑定对象，并注册：

```python
for tool in (bound_read, bound_edit, bound_bash):
    registry.register(tool)
```

这个循环等价于：

```python
registry.register(bound_read)
registry.register(bound_edit)
registry.register(bound_bash)
```

注册只是保存工具，不会执行工具。

## 6. `async`、`await` 和 `to_thread()`

### 6.1 为什么工具入口使用异步

读取文件、编辑文件、等待命令都可能花费时间。异步接口让程序在等待时有机会处理其他已经安排好的任务，也让三个工具可以统一通过：

```python
result = await tool.execute(...)
```

进行调用。

异步不保证单个文件读取更快，也不会自动让所有工具同时执行。

### 6.2 `async def` 与 `await` 分别负责什么

```python
async def execute():
    result = await some_operation()
    return result
```

| 语法 | 作用 |
|---|---|
| `async def` | 定义异步函数 |
| `await` | 等待一个可等待操作的结果；需要等待时允许调度其他任务 |

调用异步函数会得到协程对象，函数体要被等待或调度后才开始运行。例如：

```python
import asyncio

async def greet():
    print("你好")
    return "完成"

result = asyncio.run(greet())
print(result)
```

输出：

```text
你好
完成
```

已有异步函数内部通常用 `await greet()`；独立脚本顶层可以用 `asyncio.run(greet())`。在本来已有运行中事件循环的环境里，不应再直接套用 `asyncio.run()`。

### 6.3 修正关于 `await` 顺序的理解

你当时的理解是：“先执行别的，再执行 await 后面的操作。”

更准确的过程是：

1. 开始或等待指定操作。
2. 如果结果还没准备好，当前函数暂停在这里。
3. 其他已经安排好的任务有机会运行。
4. 操作完成后，当前函数取得结果，继续下一行。

```python
print("开始")
result = await some_operation()
print("完成")
```

“完成”不会在取得 `result` 之前执行。没有其他任务时，就只是等待；结果已经准备好时，也可能直接继续，不发生暂停。

### 6.4 为什么把 `_edit_text` 传给另一个函数

```python
result = await asyncio.to_thread(
    _edit_text, target, old_string, new_string
)
```

参数对应：

| 传入内容 | 用途 |
|---|---|
| `_edit_text` | 要执行的普通函数 |
| `target` | 交给该函数的第一个参数 |
| `old_string` | 第二个参数 |
| `new_string` | 第三个参数 |

`to_thread()` 会把下面的调用交给另一个线程执行：

```python
_edit_text(target, old_string, new_string)
```

线程可以先理解为程序内另一条执行路线。普通的 `_edit_text()` 负责同步读写文件；`to_thread()` 把这项工作移到线程中，减少对异步调度的阻塞。

不要写成：

```python
# 错误示例
await asyncio.to_thread(
    _edit_text(target, old_string, new_string)
)
```

这样会先在当前线程调用 `_edit_text()`，再把它返回的 `ToolResult` 交给 `to_thread()`。但 `to_thread()` 需要的是可调用对象，而不是这份结果。

### 6.5 `return await` 可以展开

```python
return await asyncio.to_thread(_read_text, target, offset, limit)
```

等价于：

```python
result = await asyncio.to_thread(_read_text, target, offset, limit)
return result
```

## 7. `safety.py`：路径检查和命令检查

### 7.1 `check_path()` 检查路径位置

```python
root = Path(self.workspace_root).resolve(strict=True)
target_path = Path(target)

if not target_path.is_absolute():
    target_path = root / target_path

resolved = target_path.resolve()

if resolved.is_relative_to(root):
    return Decision.ALLOW

return Decision.DENY
```

关键方法：

| 写法 | 含义 |
|---|---|
| `Path(text)` | 字符串转成路径对象 |
| `.is_absolute()` | 是不是绝对路径 |
| `root / target_path` | 拼接路径；这里的 `/` 不是数字除法 |
| `.resolve()` | 解析绝对路径，处理 `..`、符号链接等 |
| `.resolve(strict=True)` | 还要求路径存在 |
| `.is_dir()` | 是不是目录 |
| `.is_relative_to(root)` | 在这里判断是否为工作区本身或其下层路径 |

路径拼接可换成更直观的方法：

```python
target_path = root.joinpath(target_path)
```

假设工作区为 `D:/project`：

| 目标 | 解析后位置 | 当前路径判断 |
|---|---|---|
| `src/main.py` | `D:/project/src/main.py` | 允许 |
| `../outside.txt` | `D:/outside.txt` | 拒绝 |
| `D:/project_backup/a.txt` | 工作区外 | 拒绝 |

这里判断的是位置。目标使用 `.resolve()`，没有 `strict=True`，所以“目标文件不存在”并不必然导致路径检查拒绝；之后真正读取时才可能得到文件不存在错误。

### 7.2 `check_command()` 只返回判断，不执行命令

顺序：

```text
输入不合法 → DENY
匹配拒绝规则 → DENY
匹配审批规则 → ASK
其余情况 → ALLOW
```

输入检查：

```python
if not isinstance(command, str) or not command.strip():
    return Decision.DENY
```

可展开为：

```python
if not isinstance(command, str):
    return Decision.DENY

if command.strip() == "":
    return Decision.DENY
```

这里的 `or` 会短路：如果左边已经为真，就不计算右边，所以非字符串不会再被调用 `.strip()`。

整理文字：

```python
normalized = command.strip().casefold()
```

可拆成：

```python
cleaned = command.strip()
normalized = cleaned.casefold()
```

`.strip()` 去掉两端空白；`.casefold()` 用于忽略大小写比较，对常见英文可先理解为转小写。这里整理的是检查用的副本。

匹配规则：

```python
for pattern in DENY_PATTERNS:
    if pattern.search(normalized):
        return Decision.DENY
```

`pattern` 是预先编译的正则规则。`.search()` 在字符串中查找匹配：找到时返回匹配对象，找不到时返回 `None`。

更明确的写法：

```python
match = pattern.search(normalized)
if match is not None:
    return Decision.DENY
```

拒绝规则优先于审批规则。`ASK` 只是结果标记，不会自己弹出窗口。`ALLOW` 表示没有匹配当前拦截规则，不等于已经完整证明命令安全；这段代码不是完整的 shell 语义分析器。

## 8. `read.py` 和 `edit.py` 的职责

### 8.1 读取工具

```text
execute：检查参数和路径 → 调用线程中的 _read_text → 返回 ToolResult
_read_text：打开文件 → 逐行读取 → 选择范围 → 加行号 → 组织结果
```

行范围：

```python
end = offset + limit - 1
```

从第 2 行开始显示 3 行，就是第 2、3、4 行，所以末行是 `2 + 3 - 1 = 4`。

进阶写法与基础表达：

```python
for total, line in enumerate(file, start=1):
    ...
```

可以理解为：

```python
total = 0
for line in file:
    total = total + 1
    ...
```

```python
if offset <= total <= end:
    ...
```

等价于：

```python
if offset <= total and total <= end:
    ...
```

其他常见操作：

| 写法 | 作用 |
|---|---|
| `line.rstrip("\r\n")` | 去掉行末的换行字符 |
| `selected.append(text)` | 向列表末尾添加一项 |
| `f"{total}: {text}"` | 把变量填进字符串 |
| `"\n".join(selected)` | 用换行符连接列表里的字符串 |
| `max(total - end, 0)` | 取较大值，避免剩余行数为负 |

当前读取逻辑中，`limit` 限制返回的行数，但仍遍历整个文件来统计总行数。

### 8.2 编辑工具

```text
execute：检查输入和路径 → 在线程中调用 _edit_text → 返回结果
_edit_text：读取原内容 → 检查匹配是否唯一 → 生成新内容 → 写入文件
```

工具说明中的“必须唯一匹配”只是说明文字，真正约束替换行为的是 `_edit_text()` 中的检查代码。

开头的 `_` 是内部辅助函数的命名约定，不是 Python 强制的访问限制。

## 9. `bash.py`：一次命令执行的完整流程

### 9.1 先检查参数与安全结果

```text
参数检查 → check_command → DENY/ASK 时返回 → ALLOW 时继续
```

当前 `ASK` 分支返回“需要人工审批，尚未执行”，不会自动完成审批并再次执行。

### 9.2 条件表达式与平台参数

```python
options = (
    {"creationflags": subprocess.CREATE_NO_WINDOW}
    if os.name == "nt"
    else {"start_new_session": True}
)
```

基础写法：

```python
if os.name == "nt":
    options = {"creationflags": subprocess.CREATE_NO_WINDOW}
else:
    options = {"start_new_session": True}
```

Windows 使用前者，避免额外弹出命令窗口；其他系统使用新会话，便于管理进程组。

### 9.3 `**` 在两个位置的含义

字典中：

```python
environment = {
    **os.environ,
    "PYTHONIOENCODING": "utf-8",
    "PYTHONUNBUFFERED": "1",
}
```

表示把已有环境变量展开到新字典，然后设置额外配置。基础写法：

```python
environment = dict(os.environ)
environment["PYTHONIOENCODING"] = "utf-8"
environment["PYTHONUNBUFFERED"] = "1"
```

函数调用中：

```python
create_process(**options)
```

表示把字典中的键值作为关键字参数传入。若 `options = {"start_new_session": True}`，就相当于：

```python
create_process(start_new_session=True)
```

这里的 `create_process` 只是用于说明语法的函数名。

### 9.4 `with` 管理临时文件

```python
with TemporaryFile() as out_file, TemporaryFile() as err_file:
    ...
```

相当于嵌套两个上下文：

```python
with TemporaryFile() as out_file:
    with TemporaryFile() as err_file:
        ...
```

两份临时文件分别保存标准输出和标准错误；离开代码块后自动关闭并清理。

### 9.5 启动子进程

```python
process = await asyncio.create_subprocess_shell(
    command,
    cwd=workspace,
    stdin=asyncio.subprocess.DEVNULL,
    stdout=out_file,
    stderr=err_file,
    env=environment,
    **options,
)
```

| 参数 | 作用 |
|---|---|
| `command` | 要执行的命令 |
| `cwd` | 初始工作目录 |
| `stdin=DEVNULL` | 不提供交互输入，读取时得到输入结束信号 |
| `stdout` | 标准输出写到哪里 |
| `stderr` | 标准错误写到哪里 |
| `env` | 使用哪些环境变量 |
| `**options` | 展开平台相关启动配置 |

这里的 `await` 等待启动完成，得到 `process`，不等整条命令运行结束。

`cwd` 只设置初始目录，不会禁止命令通过 `cd` 或绝对路径访问别处。工具名叫 `bash`，但这里调用的是系统 shell，并未明确要求 Bash。

### 9.6 等待、超时和清理

```python
timed_out = False

try:
    await asyncio.wait_for(
        process.wait(),
        timeout=timeout_sec,
    )
except TimeoutError:
    timed_out = True
finally:
    if process.returncode is None or timed_out:
        await _kill_tree(process)
```

| 表达式 | 含义 |
|---|---|
| `process.wait()` | 等待进程结束 |
| `wait_for(..., timeout=...)` | 给等待设置时间限制 |
| `except TimeoutError` | 超时后记录标记 |
| `finally` | 正常结束、发生异常或任务取消时执行收尾 |
| `process.returncode is None` | 进程尚未结束 |
| `_kill_tree(process)` | 尝试终止进程及相关子进程 |

单纯等待超时，不代表命令已经终止，所以还需要清理。Windows 下辅助函数主要通过 `taskkill /T /F` 尝试清理进程树。

### 9.7 一起读取两份输出

```python
stdout, stderr = await asyncio.gather(
    asyncio.to_thread(_read_output, out_file),
    asyncio.to_thread(_read_output, err_file),
)
```

`gather()` 一起等待两项操作，结果按传入顺序返回，再分别赋值给 `stdout`、`stderr`。

忽略并发调度的区别，可以理解为：

```python
stdout = _read_output(out_file)
stderr = _read_output(err_file)
```

当前逻辑先把输出写入临时文件，再读取和截断返回内容。截断返回文字，不等于已经限制临时文件的磁盘占用。

## 10. 命令执行结果到底在哪里返回

你最后追问的核心位置是：

```python
return ToolResult(
    ok=not timed_out and process.returncode == 0,
    content=(
        f"{status}\n"
        f"stdout:\n{stdout or '(空)'}\n"
        f"stderr:\n{stderr or '(空)'}"
    ),
    meta={
        "exit_code": process.returncode,
        "timed_out": timed_out,
        "stdout": stdout,
        "stderr": stderr,
    },
)
```

这个 `return` 返回一个完整的 `ToolResult` 对象。

| 字段 | 内容 |
|---|---|
| `ok` | 是否成功 |
| `content` | 整理好的展示文字 |
| `meta` | 退出码、超时标记、正常输出、错误输出 |

在异步函数中，调用者这样接收：

```python
registry = build_default_registry("D:/test/coding-agent")
bash_tool = registry.get("bash")

result = await bash_tool.execute(command="echo hello")

print(result.ok)
print(result.content)
print(result.meta["stdout"])
print(result.meta["stderr"])
print(result.meta["exit_code"])
```

数据的传递过程：

```text
命令运行
  ↓
process 保存进程状态，临时文件保存输出
  ↓
读取临时文件，得到 stdout、stderr 字符串
  ↓
构造 ToolResult
  ↓
return 返回给调用者
  ↓
result = await bash_tool.execute(...)
  ↓
调用者读取字段，按需要显示或继续处理
```

注意区分：

| 名称 | 是什么 |
|---|---|
| `process` | 进程对象 |
| `process.returncode` | 单独的退出码，通常 `0` 表示成功 |
| `stdout`、`stderr` | 命令输出字符串 |
| `result` | 包含所有结果信息的 `ToolResult` 对象 |

`stderr` 有内容不必然代表失败。这段实现依据“没有超时，且退出码为 0”判断成功。

### 10.1 结果字符串中的简写

```python
stdout or "(空)"
```

等价于在这里选择：

```python
if stdout:
    displayed_stdout = stdout
else:
    displayed_stdout = "(空)"
```

```python
status += "追加说明"
```

等价于：

```python
status = status + "追加说明"
```

相邻字符串也会自动拼接：

```python
message = (
    "第一段\n"
    "第二段"
)
```

其中 `\n` 是换行符。

## 11. `assert` 与 pytest：为什么点击箭头没有报错

### 11.1 `assert` 是断言

```python
assert result == expected
```

意思是：要求条件成立；不成立就抛出 `AssertionError`。

可以附带说明：

```python
assert age >= 0, "年龄不能为负数"
```

正常未优化执行时，逻辑可理解为：

```python
if not (age >= 0):
    raise AssertionError("年龄不能为负数")
```

如果错误没有被当前测试处理，这个测试函数会在这里中断，后面的 `print()` 不会执行；pytest 通常仍会继续运行其他测试。

Python 使用 `-O` 优化时可以跳过断言，所以权限检查和必须执行的输入校验应使用 `if` 等实际逻辑，不能依赖 `assert`。

### 11.2 当时的断言为什么失败

曾经写成：

```python
assert policy.check_path("src/main.py") == Decision.DENY
```

但该相对路径会拼到工作区内部，实际得到 `ALLOW`。因此当时是“实际结果为允许，测试要求拒绝”，断言失败。

如果预期是允许工作区内路径，断言应检查 `Decision.ALLOW`。应先确认需求，再决定改测试还是改实现。

### 11.3 编辑器箭头和 pytest 不同

你截图里的箭头相当于直接执行：

```powershell
python tests/coding_agent/test_safety.py
```

该文件主要定义测试函数，没有主动调用它们，所以导入正常时可能没有任何输出。

pytest 则会发现测试、准备参数并调用它们：

```powershell
Set-Location -LiteralPath 'D:\test\coding-agent'
.\.venv\Scripts\python.exe -m pytest tests/coding_agent/test_safety.py -q -s
```

| 参数 | 作用 |
|---|---|
| `-m pytest` | 使用所选 Python 解释器运行 pytest |
| `-q` | 简化报告 |
| `-s` | 关闭常规输出捕获，显示测试中的打印 |

`-s` 不会跳过失败断言。函数在打印前失败，打印仍不会发生。

### 11.4 `tmp_path` 从哪里来

```python
def test_example(tmp_path):
    ...
```

`tmp_path` 是 pytest 提供的 fixture（测试准备机制），会为测试提供临时目录路径。

pytest 调用测试时会自动提供它；直接写 `test_example()` 不会自动获得这个参数。

## 12. `from __future__ import annotations`

你的疑问：这是什么导入，为什么放错位置会报错？

它是 Python 的特殊声明，改变类型注解的处理方式，不是安装模块，也不是导入异步功能。

在 Python 3.13 中，它让注解先以字符串形式保存，而不是在定义时立即求值。

例如：

```python
from __future__ import annotations

class Person:
    def get_self(self) -> Person:
        return self
```

类还没有创建完成时，类内部的 `Person` 注解不需要马上解析。

另一种基础写法是手动加引号：

```python
class Person:
    def get_self(self) -> "Person":
        return self
```

### 12.1 必须放在普通导入之前

合法顺序：

```python
"""文件说明。"""

from __future__ import annotations

import asyncio
from pathlib import Path
```

曾经 `edit.py` 报错的原因是把它写在普通导入之后：

```python
# 错误顺序
import asyncio
from __future__ import annotations
```

报错：

```text
SyntaxError: from __future__ imports must occur at the beginning of the file
```

当时 pytest 在导入模块阶段就失败，测试还没有真正开始。整理时，`edit.py` 和 `read.py` 中的这句声明都已经放到了普通导入之前。

### 12.2 测试输出中的警告不是这次失败原因

```text
PytestDeprecationWarning:
asyncio_default_fixture_loop_scope is unset
```

这是 pytest-asyncio 的配置提醒，和上面的导入语法错误是两件事。排错时先看最终导致中断的异常，例如 `SyntaxError`、`TypeError`、`AssertionError`，不要把最前面的警告直接当成根因。

## 13. 常用语法速查

| 写法 | 含义或基础表达 |
|---|---|
| `not value` | 对真假取反 |
| `a and b` | 两个条件都成立；也具有短路行为 |
| `a or b` | 判断时任一成立即可；表达式会返回选中的操作数 |
| `x == y` | 比较值是否相等 |
| `x is y` | 判断是不是同一个对象 |
| `x is None` | 检查是否为 `None` |
| `isinstance(x, str)` | 判断是否是字符串或其子类实例 |
| `type(x) is int` | 要求实际类型恰好是 `int`，不接受 `True`、`False` |
| `if remaining:` | 在当前整数场景中表示非零；本项目这里剩余行数不会为负 |
| `a <= x <= b` | 相当于 `a <= x and x <= b` |
| `f"结果：{value}"` | 将变量内容填入字符串 |
| `[]` | 空列表 |
| `{}` | 空字典 |
| `(a, b, c)` | 元组，可供循环依次取出 |
| `items.append(x)` | 向列表末尾添加元素 |
| `mapping[key]` | 按键读取字典值 |
| `with ... as x` | 管理资源的进入与退出；文件场景会自动关闭 |
| `except (...) as exc` | 捕获列出的异常，并把错误对象保存为 `exc` |
| `finally` | 当前异常处理结构的收尾部分 |
| `result = await func(...)` | 等异步操作完成，把返回值保存给 `result` |

枚举成员如 `Decision.ALLOW` 可以用 `is` 比较；字符串、数字比较值时通常用 `==`，不要把 `is` 当作通用的相等比较。

## 14. 今日问题复盘与自测

### 14.1 当天遇到的问题

| 现象 | 原因 | 应检查的位置 |
|---|---|---|
| 点运行箭头没有输出 | 文件定义了函数，没有调用测试 | 运行方式；使用 pytest |
| 没有打印“继续执行” | 前面的断言失败，测试已中断 | 第一个失败断言 |
| `ALLOW` 与 `DENY` 比较失败 | 测试预期与路径判断结果不一致 | 测试要求和实际需求 |
| 缺少 `workspace_root` | 原始工具被注册，预填后的对象未使用 | `registry.py` 中注册的是哪个对象 |
| `from __future__` 报语法错误 | 普通导入写在它前面 | 把声明移到文件说明后、普通导入前 |
| 返回了结果却没有看到输出 | `return` 没有自动打印 | 调用者是否读取或展示 `result` |

### 14.2 先自己回答

1. `READ.execute` 和 `READ.execute(...)` 有什么区别？
2. `execute=execute` 左右两个名字各指什么？
3. `partial(READ.execute, workspace_root="D:/project")` 提前填了哪个参数？
4. 创建 `bound_read` 后，为什么还必须注册它？
5. 停在 `await` 时，当前函数会提前执行下一行吗？
6. 为什么不能把 `_edit_text(...)` 的结果当作 `to_thread()` 的第一个参数？
7. `create_subprocess_shell()` 完成是否代表命令已经执行完毕？
8. 完整命令结果由哪个 `return` 返回？调用者用哪个变量接收？
9. 为什么直接运行测试文件可能什么都不输出？
10. `Decision.ASK` 是否代表已经执行了审批操作？

### 14.3 核对答案

1. 前者取出函数，后者调用函数；异步调用还需等待或调度。
2. 左边是 `Tool` 的参数名，右边是前面定义的执行函数。
3. 预填 `workspace_root`；其余参数仍由调用者或函数默认值提供。
4. 否则登记表仍保存原始工具，后续取出的不是绑定版本。
5. 不会。结果就绪后才继续当前函数；等待期间其他任务可能运行。
6. `to_thread()` 需要可调用对象；带括号会先执行函数，得到结果对象。
7. 不代表。它返回进程对象；后面用 `process.wait()` 等结束。
8. `return ToolResult(...)`；例如 `result = await bash_tool.execute(...)`。
9. 定义函数不等于调用；pytest 负责发现并调用测试函数。
10. 不代表。它只是审批标记，询问与授权流程需要调用者实现。

## 15. 回到项目时，从这些文件开始复习

| 文件 | 重点复习内容 |
|---|---|
| [safety.py](D:/test/coding-agent/src/coding_agent/core/safety.py) | 路径检查、命令分类、条件判断与正则匹配 |
| [read.py](D:/test/coding-agent/src/coding_agent/core/tools/read.py) | 行范围、循环、线程执行和结果组织 |
| [edit.py](D:/test/coding-agent/src/coding_agent/core/tools/edit.py) | 函数作为参数、编辑入口与辅助函数 |
| [bash.py](D:/test/coding-agent/src/coding_agent/core/tools/bash.py) | 子进程、超时清理、输出与返回值 |
| [registry.py](D:/test/coding-agent/src/coding_agent/core/tools/registry.py) | `partial()`、`replace()` 和工具登记 |
| [tools.py](D:/test/coding-agent/src/agent_core/tools.py) | `Tool`、`ToolResult`、`ToolRegistry` 的定义 |
| [test_safety.py](D:/test/coding-agent/tests/coding_agent/test_safety.py) | 断言、pytest 与测试预期 |

复习顺序建议：先用自己的话解释第 1、3、6、10 节，再看具体文件。重点始终是三个问题：**此时拿到的是什么对象？这一步有没有真正调用函数？返回值最后交给了谁？**
