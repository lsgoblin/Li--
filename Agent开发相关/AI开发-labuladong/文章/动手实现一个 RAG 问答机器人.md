> 原文：[https://labuladong.online/zh/ai-coding/basics/rag-qa-bot/](https://labuladong.online/zh/ai-coding/basics/rag-qa-bot/)

# 动手实现一个 RAG 问答机器人

> 一句话总结 文档太多、上下文放不下的时候，可以先用 embedding 找出和问题最相关的几段，只把这几段放进上下文，让模型照着资料回答，这就是 RAG。

[动手实现一个 AI chatbot](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/) 那篇做了一个能聊天的机器人，但它只见过模型训练时的数据。如果你想让 chatbot 回答你公司内部的产品问题，比如「会员多少钱」、「能不能导出我的数据」，模型一无所知，只能基于概率瞎编。

最直接的想法是把整份产品文档塞进 context 里，但对于有点规模的产品，文档可能有上千页，再大的上下文窗口也装不下。就算硬装得下，每次提问都把整份文档发一遍，token 费用也吃不消。

但仔细想想，用户每次提问其实只关心整份文档里很小的一部分，比如想开通会员的人只关心价格等信息，并不关心其他的产品细节。

所以真正要解决的问题是：**先从一大堆文档里挑出和当前问题相关的几段，再把这几段塞进 chatbot 的上下文里，让模型根据这些真实准确的信息回答问题**。这就是 **RAG（Retrieval-Augmented Generation，检索增强生成）**的全部思路：检索 + 生成。

## 为什么需要 embedding

搜索相关片段，最朴素的办法是关键词搜索，比如用户问「会员多少钱」，就搜索文档中包含「会员」等关键词的片段。

**但这里有一个问题：精确字符串匹配算法无法处理语义相似的文本**。比如用户问「怎么开通高级版」，文档里相关段落写的是「Pro 订阅的购买流程」，「高级版」和「Pro 订阅」一个字都不重合，grep 找不到。

再比如用户问「我能下载我的数据吗」，文档里的标题是「数据导出」，「下载」和「导出」也对不上。

要解决这个问题，就得给文字找一种新的表示方式，让计算机能够判断两段话是否是「意思相近」的，而不是仅通过字符串匹配来判断。这就是 **embedding** 模型干的事：给一段文本，输出一个固定长度的向量（一组浮点数），关键性质是**意思相近的文本，向量在空间中也相近**。

实际维度通常是几百到几千，比如本文后面用的 Qwen3-Embedding-0.6B 输出 1024 维向量。每一维代表什么没有显式含义，是模型从海量数据里学出来的隐式特征。

你可以类比成地图上的坐标来理解，北京和天津地理位置近，坐标就接近，北京和巴黎位置远，坐标就差得多。embedding 就是给每段文字配了一个「语义空间」里的坐标，相当于空间中的一个点，两段文本相当于两个点，语义相近的话两个点的距离就近，语义不相近的话距离就远。

具体的相近程度可以用一个公式算出来，叫**余弦相似度**（cosine similarity），取值在 -1 到 1 之间，越接近 1 说明语义越相似，接近 -1 说明语义越不相似。公式细节先不用管，后面会有现成的 API 帮你算，我们直接动手实现一个简单的 RAG 系统。

## 动手实现

embedding 模型也有现成的云 API 可调（OpenAI、阿里云百炼等），但为了方便，我们直接找一个开源 embeding 模型下载到本地，直接跑起来调用。

embedding 模型本身比 LLM 小得多，普通笔记本 CPU 就能跑得动，本地跑既不用支付 API 费用，也不需要去云厂商注册账号，对于本教程跑的 demo 场景比较方便。

但在实际生产环境中，如果你要部署 RAG 系统给用户提供服务，去云厂商购买开箱即用的 API 可能会更方便些。

先装环境：

```
pip install -U sentence-transformers modelscope
```

`sentence-transformers` 是专门用来加载和运行 embedding 模型的库，提供简洁的 `encode` API 把文本变成向量。`modelscope` 是阿里的开源模型库，下载 Qwen 系列模型的速度更快。

我们用 [Qwen3-Embedding-0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B)，是阿里通义千问团队 2025 年开源的 embedding 模型系列里最小的版本，权重 1.1GB，普通笔记本 CPU 上能跑。

它在主流的多语言检索榜单（MTEB）上是同体量小模型里效果最好的，中英双语的检索效果都不错。

### 准备文档

我们来虚构一个产品的文档片段。注意 RAG 系统里**文档不是整篇丢进去的**，要先按一定规则切成若干小段，这一步叫「分块」（chunking）。

为什么要切成小段呢，主要有两个原因。

首先，embedding 模型本身有输入长度限制，整篇长文档可能根本塞不下编码器，无法正确编码成语义向量。

其次是检索粒度问题。假设你的检索粒度很粗，编码时每个文本块都是整篇文档，那么检索结果也是整篇文档，如果放到 LLM 的上下文中，比较浪费 token。

但如果你的检索粒度细一些，检索结果是文档中包含关键信息的片段，那么就能大幅节省 token，同时又能保证结果的准确性。

分块怎么切才合理是个独立话题，之后再具体介绍，下面这 8 段就当作已经切好的文档片段直接用：

```
# 模拟某 SaaS 产品的文档片段
documents = [
    {
        "title": "Pro 订阅",
        "url": "https://docs.example.com/billing/pro",
        "text": "Pro 订阅分为月度和年度两种。月度 38 元，年度 388 元，年度比月度便宜约 15%。订阅可随时取消，取消后保留至当期结束。",
    },
    {
        "title": "免费版限制",
        "url": "https://docs.example.com/billing/free-limits",
        "text": "免费版用户每月最多创建 3 个项目，单个项目大小不超过 100MB。需要更多额度需升级到 Pro 订阅。",
    },
    {
        "title": "数据导出",
        "url": "https://docs.example.com/data/export",
        "text": "在「设置 → 数据」页面可以一键导出全部账户数据，导出格式为 JSON 压缩包。导出请求会在 24 小时内通过邮件发送下载链接。",
    },
    {
        "title": "账户注销",
        "url": "https://docs.example.com/account/deletion",
        "text": "进入「设置 → 账户」点击「永久删除账户」即可注销。注销后账户数据保留 30 天，期间登录可恢复，30 天后彻底清除无法找回。",
    },
    {
        "title": "修改邮箱地址",
        "url": "https://docs.example.com/account/email",
        "text": "在「设置 → 账户 → 登录邮箱」处可更换邮箱，需要原邮箱和新邮箱各点击一次确认链接才能生效。",
    },
    {
        "title": "重置密码",
        "url": "https://docs.example.com/account/reset-password",
        "text": "登录页点击「忘记密码」，输入注册邮箱即可收到重置链接。重置链接 30 分钟内有效，过期后需重新申请。",
    },
    {
        "title": "API 速率限制",
        "url": "https://docs.example.com/api/rate-limit",
        "text": "免费版每分钟最多 60 次 API 请求，Pro 用户每分钟 600 次。超过限制会返回 429 状态码，建议客户端做指数退避重试。",
    },
    {
        "title": "团队协作",
        "url": "https://docs.example.com/team/collaboration",
        "text": "Pro 用户可以创建团队空间，邀请成员协同编辑。团队空间下的项目对所有成员可见，权限分为只读、可写、管理员三档。",
    },
]
```

实际项目中这些文档可能来自爬取的网页、解析后的 PDF、客服工单系统，最终都会变成这种形式：一个数组，每个元素是一段文本加上若干元数据。

上面的例子中，`text` 字段是文档片段的正文，`title` 和 `url` 字段是对应的元数据。这个元数据可以自定义，比如线上文档的问答场景中，一般都会有 `url` 字段记录文档对应的页面地址，这样可以反查到文本片段对应的原文链接，需要时可以让用户或 Agent 去查看原文。

### 编码向量并建立索引

把整个知识库的文档切片之后，就可以把所有文档片段批量编码成向量并建立索引。把下面这段保存成 `build_index.py`：

```
# build_index.py
import json
import numpy as np
from modelscope import snapshot_download
from sentence_transformers import SentenceTransformer

# 第一次会从 modelscope 下载约 1.1GB 模型权重，缓存到 ~/.cache/modelscope/
# 之后 snapshot_download 会直接返回缓存路径，不再下载
model_dir = snapshot_download("Qwen/Qwen3-Embedding-0.6B")
model = SentenceTransformer(model_dir)

# 把上面那个 documents 列表完整粘贴到这里
documents = [
    ...
]

# 只对每条文档的 text 字段编码，metadata 不参与向量计算
texts = [doc["text"] for doc in documents]
# encode 默认返回 numpy 数组，可以直接传给 np.save
doc_embeddings = model.encode(texts)
print(f"文档数：{len(documents)}, 向量形状：{doc_embeddings.shape}")

# 把向量和带 metadata 的原始文档一起保存
# 注意：doc_embeddings 第 i 行向量必须对应 documents 第 i 个 dict，下标要严格一一对应
np.save("doc_embeddings.npy", doc_embeddings)
with open("documents.json", "w", encoding="utf-8") as f:
    json.dump(documents, f, ensure_ascii=False, indent=2)
print("索引已保存到 doc_embeddings.npy 和 documents.json")
```

运行 `python build_index.py`，第一次运行会下载约 1.1GB 模型权重，之后启动只要几秒。`model.encode(texts)` 把 8 段文本批量编码成向量，结果是一个 (8, 1024) 的矩阵，每行一个 1024 维向量。

1024 是 Qwen3-Embedding-0.6B 这个模型的固定输出维度，换别的 embedding 模型这个数字会变（几百到几千都有）。

跑完目录里会多两个文件：

- `doc_embeddings.npy`：保存所有文档的向量矩阵
- `documents.json`：保存原始文档（包括 text + metadata）

为什么要保存？因为文档内容一般是不变的，不可能每个查询请求过来你都重新编码一遍所有文档。

只需要编码一次存下来，后续查询直接从文件加载向量做相似度计算，毫秒级响应，这是 RAG 系统的基础工程优化。

### 查询并检索

确保 `build_index.py` 已经跑过、当前目录有 `doc_embeddings.npy` 和 `documents.json` 这两个文件，再把下面这段保存成 `search.py`，跟 `build_index.py` 放同一个目录里：

```
# search.py
import json
import sys
import numpy as np
from modelscope import snapshot_download
from sentence_transformers import SentenceTransformer

if len(sys.argv) < 2:
    print("用法：python search.py <查询语句>")
    sys.exit(1)
query = sys.argv[1]

# 加载之前保存的索引（向量和原文）
doc_embeddings = np.load("doc_embeddings.npy")
with open("documents.json", "r", encoding="utf-8") as f:
    documents = json.load(f)

# 加载同一个 embedding 模型用来编码查询
# 必须和建索引时用同一个模型，否则向量的维度对不上
model_dir = snapshot_download("Qwen/Qwen3-Embedding-0.6B")
model = SentenceTransformer(model_dir)

# 对用户问题进行编码，变成语义向量
query_embedding = model.encode([query], prompt_name="query")
similarities = model.similarity(query_embedding, doc_embeddings).numpy()[0]

# 取相似度最高的 top 3 文档
top3 = np.argsort(-similarities)[:3]

print(f"\n查询：{query}")
for rank, idx in enumerate(top3, 1):
    doc = documents[idx]
    score = similarities[idx]
    print(f"  Top {rank} 相似度 {score:.3f}  下标 {idx}")
    print(f"    标题：{doc['title']}")
    print(f"    链接：{doc['url']}")
    print(f"    片段：{doc['text']}")
```

加载索引时**不需要重新编码文档**，直接 `np.load` 把上一步保存的向量读回来就行，这就是「保存索引」的价值。

试着问几个问题，看看是否能检索出相关的文档：

```
$ python search.py "你们家高级版多少钱"

查询：你们家高级版多少钱
  Top 1 相似度 0.444  下标 0
    标题：Pro 订阅
    链接：https://docs.example.com/billing/pro
    片段：Pro 订阅分为月度和年度两种。月度 38 元，年度 388 元，年度比月度便宜约 15%。订阅可随时取消，取消后保留至当期结束。
  Top 2 相似度 0.336  下标 1
    标题：免费版限制
    ...

$ python search.py "我能下载自己的数据吗"

查询：我能下载自己的数据吗
  Top 1 相似度 0.547  下标 2
    标题：数据导出
    链接：https://docs.example.com/data/export
    片段：在「设置 → 数据」页面可以一键导出全部账户数据，导出格式为 JSON 压缩包...
  ...

$ python search.py "怎么注销账号"

查询：怎么注销账号
  Top 1 相似度 0.800  下标 3
    标题：账户注销
    链接：https://docs.example.com/account/deletion
    ...

$ python search.py "调用接口太频繁会怎样"

查询：调用接口太频繁会怎样
  Top 1 相似度 0.585  下标 6
    标题：API 速率限制
    链接：https://docs.example.com/api/rate-limit
    ...
```

每个查询的 top 1 都精准命中了相关文档，但用的关键词跟原文几乎不重合，这是 grep 这种纯字符串匹配做不到的。

更重要的是，检索结果除了文本片段，还顺便返回了 `title` 和 `url`。有了这两个字段，最终的回答可以附上引用链接方便用户查看详情。

## 向量数据库与索引框架

回头看上面的检索 demo，把整个流程捋一遍：

1. 把文档片段用 embedding 模型编码成向量，存到 `.npy` 文件
2. 把原文和 metadata 存到 `.json` 文件，用下标和向量对齐
3. 查询时编码问题，拿着问题向量去找相似的文档片段，排序取 top-k 个文档片段作为查询结果

这套手搓实现讲清楚了 RAG 的核心机制，但有几件事工程上没处理：

- 数据量大时，用 numpy 暴力算余弦相似度太慢，要用专门的近似最近邻索引算法
- 文档持续更新时要支持增量增删，不能每次都重跑全量编码
- metadata 完全靠字典维护，下标一旦错位就乱了
- 跨进程共享、权限管控、多租户，靠裸文件做不到

这些工程细节就是**向量数据库**和**索引框架**要解决的。

### 「向量搜索算法」和「向量数据库」是两件事

容易混淆的一点：「向量搜索算法」和「向量数据库」其实是两个层次的东西。

**向量搜索算法**指的是「怎么从一大堆向量里找出最相似的 top-k」。最朴素的就是我们手搓的暴力余弦相似度，文档少时够用。

文档量上去后会用 [HNSW](https://arxiv.org/abs/1603.09320)、IVF、ScaNN 等近似最近邻（ANN）算法，牺牲一点精度换大幅速度提升。

**向量数据库**是围绕向量存储 + 检索的工程封装。除了搜索算法，还要管持久化、metadata 关联、增量更新、权限等。

主流的几个向量数据库：

- [Chroma](https://docs.trychroma.com/)：嵌入式向量数据库，`pip install` 就能用，不需要起服务，最适合小规模应用
- [LlamaIndex](https://docs.llamaindex.ai/)：再往上一层，把 RAG 整套流水线（分块、检索、prompt 拼接、调 LLM）都封装好
- Pinecone、Milvus 等：服务端向量数据库，处理百万、千万、亿级文档

它们底层用的搜索算法各有侧重，但对开发者暴露的接口都很类似：把 `(文本, metadata)` 存进去，查询时给个文本拿回 top-k 个最相关的记录。

### 用 Chroma 重写检索

刚才我们手搓了一个简单的 RAG 检索系统，元数据和编码后的语义向量都是存在本地磁盘的。

现在我们不再手搓了，用 Chroma 这个轻量向量数据库重写，先装一下：

```
pip install chromadb
```

把 `build_index.py` 用 Chroma 改写：

```
# build_index.py
import chromadb
from chromadb.utils import embedding_functions
from modelscope import snapshot_download

# 复用之前下好的 Qwen3-Embedding 模型权重
model_dir = snapshot_download("Qwen/Qwen3-Embedding-0.6B")
embed_fn = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name=model_dir,
)

# 创建一个本地持久化的向量数据库，存储路径是 ./chroma_db
client = chromadb.PersistentClient(path="./chroma_db")

# Chroma 默认用 L2 距离计算相似度，这里改成余弦距离算法
# 和之前手搓版本保持一致
collection = client.get_or_create_collection(
    name="example_product_docs",
    embedding_function=embed_fn,
    configuration={"hnsw": {"space": "cosine"}},
)

# 还是前面那 8 段文档片段，复制过来
documents = [
    ...
]

# 批量写入：documents（正文）、metadatas（元数据）、ids 三者按位置对应
# Chroma 内部会自动调用 embed_fn 把 documents 编码成向量
collection.add(
    documents=[d["text"] for d in documents],
    metadatas=[{"title": d["title"], "url": d["url"]} for d in documents],
    ids=[f"doc-{i}" for i in range(len(documents))],
)

print(f"写入完成，集合大小：{collection.count()}")
```

跑 `python build_index.py`，输出：

```
写入完成，集合大小：8
```

跑完目录里多一个 `chroma_db/` 文件夹，里面是 SQLite + 二进制文件，就是 Chroma 持久化的索引。

注意 ids 写死成 `doc-0` 到 `doc-7`，重复跑会因为 ID 冲突报错。如果想改文档列表重新建索引，先 `client.delete_collection("example_product_docs")` 清掉旧的再跑。

和手搓版本相比有几个变化：

- Chroma 不需要你手动管 metadata 关联，`add()` 直接传 `documents`、`metadatas`、`ids` 三个并行列表就行，内部按下标一一对应保存。
- 不用你自己调 `encode`，把 `embedding_function` 注册到 collection 上后，Chroma 会在 `add()` 和 `query()` 时自动调用，将文本转化为语义向量。
- 持久化也由 Chroma 接管，`PersistentClient(path=...)` 指定一个目录，启动时直接读取，不需要我们手动管理如何存储元数据和向量。

把 `search.py` 也改一下：

```
# search.py
import sys
import chromadb
from chromadb.utils import embedding_functions
from modelscope import snapshot_download

if len(sys.argv) < 2:
    print("用法：python search.py <查询语句>")
    sys.exit(1)
query = sys.argv[1]

# 加载同一个 embedding 模型用来编码查询
model_dir = snapshot_download("Qwen/Qwen3-Embedding-0.6B")
embed_fn = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name=model_dir,
)

# 打开之前建好的索引（同一个路径 + 同一个 collection 名）
client = chromadb.PersistentClient(path="./chroma_db")
collection = client.get_collection(
    name="example_product_docs",
    embedding_function=embed_fn,
)

# 一行搞定检索：传入查询文本，自动编码成向量并返回 top-k 最相似的文档
results = collection.query(query_texts=[query], n_results=3)

# 取出本次查询的结果
docs = results["documents"][0]
metas = results["metadatas"][0]
dists = results["distances"][0]

print(f"\n查询：{query}")
for rank, (text, meta, dist) in enumerate(zip(docs, metas, dists), 1):
    # cosine 距离 = 1 - cosine 相似度
    similarity = 1 - dist
    print(f"  Top {rank} 相似度 {similarity:.3f}")
    print(f"    标题：{meta['title']}")
    print(f"    链接：{meta['url']}")
    print(f"    片段：{text}")
```

`collection.query(query_texts=[query], n_results=3)` 这一行把「编码查询 + 算相似度 + 排序 + 返回 metadata」整套流程封装好了，比手搓版本干净很多。

向量数据库通常用「距离」表示远近，距离越小越相似，数值含义跟相似度相反。Chroma 在 cosine 空间下约定 `distance = 1 - cosine_similarity`，所以我们要 `1 - dist` 才能反推回相似度。

跑几个查询试试：

```
$ python search.py "你们家高级版多少钱"

查询：你们家高级版多少钱
  Top 1 相似度 0.448
    标题：Pro 订阅
    链接：https://docs.example.com/billing/pro
    片段：Pro 订阅分为月度和年度两种。月度 38 元，年度 388 元...
  ...

$ python search.py "我能下载自己的数据吗"

查询：我能下载自己的数据吗
  Top 1 相似度 0.628
    标题：数据导出
    ...

$ python search.py "怎么注销账号"

查询：怎么注销账号
  Top 1 相似度 0.771
    标题：账户注销
    ...

$ python search.py "调用接口太频繁会怎样"

查询：调用接口太频繁会怎样
  Top 1 相似度 0.711
    标题：API 速率限制
    ...
```

Top-1 命中的文档和手搓版本完全一致，但相似度数字略有差别，这是因为 Chroma 内置的编码算法略有差别，我们这里就不展开了。

下面我们把向量搜索功能集成到 chatbot 中，也基于 Chroma 写，代码会更干净。

## 把 RAG 装进 chatbot

有了向量数据库，把 RAG 装进 chatbot 就很简单了，我们改造一下 [之前实现的 chatbot](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/)，让它支持 RAG 检索。

逻辑还是那套：用户每提一个问题，先做一次 RAG 检索，把检索到的几段文档拼到 system prompt 里，然后让模型基于这段上下文回答。

确保你已经 [配好了 DeepSeek API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/)，以及前面的 Chroma 版 `build_index.py` 已经跑过、本地有 `chroma_db/` 这个目录。

然后把下面这段代码保存成 `rag_chatbot.py`：

```
# rag_chatbot.py
import os
import chromadb
from chromadb.utils import embedding_functions
from modelscope import snapshot_download
from openai import OpenAI

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

llm_client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

# 启动时打开向量数据库
model_dir = snapshot_download("Qwen/Qwen3-Embedding-0.6B")
embed_fn = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name=model_dir,
)
client = chromadb.PersistentClient(path="./chroma_db")
collection = client.get_collection(
    name="example_product_docs",
    embedding_function=embed_fn,
)

def retrieve(query, top_k=3):
    """对一条查询返回 top-k 相关文档（带 metadata）"""
    results = collection.query(query_texts=[query], n_results=top_k)
    docs = results["documents"][0]
    metas = results["metadatas"][0]
    return [
        {"title": m["title"], "url": m["url"], "text": t}
        for m, t in zip(metas, docs)
    ]

def build_system_prompt(retrieved_docs):
    """把检索到的片段 + metadata 拼进 system prompt"""
    blocks = [f"[{d['title']}]({d['url']})\n{d['text']}" for d in retrieved_docs]
    context = "\n\n".join(blocks)
    return (
        "你是产品客服助手，请基于下面「参考资料」回答用户问题。\n"
        "如果参考资料里没有答案，明确告诉用户「文档中没有相关信息」，不要编造。\n"
        "回答末尾用 Markdown 链接列出引用的文档标题。\n\n"
        f"参考资料：\n{context}"
    )

print("输入消息开始聊天，输入 q 退出\n")
while True:
    user_input = input("你: ")
    if user_input.strip() == "q":
        break

    # 先 RAG 检索，再调 LLM
    retrieved = retrieve(user_input)
    print(f"  [检索] 命中 {[d['title'] for d in retrieved]}")

    messages = [
        {"role": "system", "content": build_system_prompt(retrieved)},
        {"role": "user", "content": user_input},
    ]
    response = llm_client.chat.completions.create(
        model="deepseek-flash",
        messages=messages,
        extra_body={"thinking": {"type": "disabled"}},
    )
    print(f"AI: {response.choices[0].message.content}\n")
```

代码核心就两个简短函数：`retrieve` 用 Chroma 检索文档，`build_system_prompt` 把检索结果拼成 markdown 形式塞进 system prompt。

设好环境变量直接跑：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python rag_chatbot.py
```

跑出来大概是这样：

```
你: 你们家高级版多少钱
  [检索] 命中 ['Pro 订阅', '免费版限制', 'API 速率限制']
AI: 根据参考资料，Pro 订阅分为月度和年度两种：月度 38 元，年度 388 元
（年度比月度便宜约 15%）。订阅可随时取消，取消后保留至当期结束。

[Pro 订阅](https://docs.example.com/billing/pro)

你: 我能下载我的数据吗
  [检索] 命中 ['数据导出', 'API 速率限制', '免费版限制']
AI: 是的，您可以下载您的数据。在「设置 → 数据」页面可以一键导出全部账户数据，
导出格式为 JSON 压缩包，导出请求会在 24 小时内通过邮件发送下载链接。

[数据导出](https://docs.example.com/data/export)

你: 你们卖咖啡吗
  [检索] 命中 ['API 速率限制', '免费版限制', 'Pro 订阅']
AI: 文档中没有相关信息。
```

几个值得留意的细节。

第一，问「高级版多少钱」时，RAG 检索把它匹配到了 Pro 订阅文档，证明 embedding 在「高级版」和「Pro」这两个完全不重合的词之间确实建立了语义关联。LLM 收到这份资料后直接基于它给出 Pro 价格的答案，引用也指向 `Pro 订阅`。

第二，回答末尾自动附了 markdown 引用链接，链接来自我们 metadata 里的 `title` 和 `url`。因为我们在 System Prompt 中要求 LLM 这样做，这就是真实 RAG 问答产品里那种「答完附引用」的效果。

第三，问到完全不相关的问题（卖咖啡），即便检索还是会返回 top-3 最相似的文档，但因为我们在 system prompt 里明确要求「找不到就说找不到」，模型不会硬凑答案。

你可能会注意到这个 demo 是单轮的，每次都重新检索、不维护对话历史。真实场景多轮对话还要再处理一层「指代消解」，比如用户先问「Pro 多少钱」，再问「那年付呢」，第二轮的准确查询其实应该是「Pro 年付多少钱」。

这并不难处理，可以让 LLM 通过完整上下文来生成合理的查询语句，我们的 demo 就先不考虑这些细节问题。

## 总结

整套 demo 跑下来，RAG 的关键步骤就清楚了：

把文档切成片段，用 embedding 模型编码成向量存到向量库；查询时把问题也编成向量，从库里找出语义最近的几段塞进 system prompt，让 LLM 基于这些资料回答。

不过有些细节没讲清楚，比如：embedding 模型为什么能学到这种语义编码？真实场景下文档怎么切才合理？什么场景适合 RAG？

这些都在下一篇 [RAG 原理与适用边界](https://labuladong.online/zh/ai-coding/basics/rag-principles/) 里讲解。
