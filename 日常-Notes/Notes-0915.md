## skills.md与Agent.md区别

AGENTS.md 用来持续指导行为，Skill 用来封装可复用的工作流程


## agent过度防御：https://github.com/wanshuiyin/HERO-Anti-OverDefense/




## Python语法：D:\test\deployment-model-v2\src\config.py，loaders.py

这个文件是做什么的，如何被外部进行调用的

### @dataclass

@dataclass
class User:
    name: str
    age: int

这里的 @dataclass 就是把下面这个普通的 User 类处理成一个数据类（data class）

### 函数定义
我有这几个疑问：在这几个函数`discover_documents()`：寻找目录中的文件。

1. `load_document()`：加载单个文件。
2. `load_documents()`：批量加载整个目录。中的Path是什么，类还是，源定义在哪里，然后在schemas.py中的py语法下class是如何定义的




### 如何被外部进行导入

from src.config import get_settings

settings = get_settings()

### 类
@dataclass(slots=True)
class TextChunk:
    """A text segment ready for embedding and retrieval."""

    chunk_id: str
    source_doc: str
    chunk_text: str
    chunk_index: int
    metadata: dict[str, Any] = field(default_factory=dict)

等价于

class TextChunk:
    def __init__(
        self,
        chunk_id: str,
        source_doc: str,
        chunk_text: str,
        chunk_index: int,
        metadata=None
    ):
        self.chunk_id = chunk_id
        self.source_doc = source_doc
        self.chunk_text = chunk_text
        self.chunk_index = chunk_index

        if metadata is None:
            metadata = {}

        self.metadata = metadata

如何使用

类似这样：

类 TextChunk
    ↓
相当于模板

对象 chunk1
    ↓
根据模板创建出来的一个具体实例

## claude code 源码下载
https://github.com/claude-code-best/claude-code



## 按照hero的规则来维护与修正项目stock_ai
项目进行减法处理：


