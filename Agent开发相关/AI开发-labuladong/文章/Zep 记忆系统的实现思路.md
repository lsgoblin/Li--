> 原文：[https://labuladong.online/zh/ai-coding/basics/zep-memory/](https://labuladong.online/zh/ai-coding/basics/zep-memory/)

# Zep 记忆系统的实现思路

> 一句话总结 Zep 把记忆存成一张实体关系图，并给每条事实记上时间。事实变了，旧的那条只会被标记为失效，不会删掉，所以随时能查到过去某个时刻的状态。

[mem0 记忆库的实现思路](https://labuladong.online/zh/ai-coding/basics/mem0-memory/) 拆的是「可变的 RAG」这条路：把对话提炼成一条条事实，编码成向量存进向量库，用的时候靠语义检索捞回来。

这一篇看另一条完全不同的路：[Zep](https://github.com/getzep/zep)。它不把记忆当成一堆孤立的事实，而是建成一张**会随时间演化的关系图**，还给每条事实记上完整的时间线。

先说清楚 Zep 和它开源内核的关系。Zep 本身是一个商业的托管记忆服务，真正开源、能让你读到实现的是它的内核 [Graphiti](https://github.com/getzep/graphiti)，一个时序知识图谱库。本文讲的原理都来自 Graphiti。

它和 mem0 解决的是同一个问题（给 Agent 加记忆），但思路差得很远。读完你会发现，这两条路各有各的适用场景，不是谁取代谁。

## 把记忆存成一张关系图

mem0 存记忆是「平铺」的：每条记忆就是一句话，比如「用户爱吃辣」「用户叫 Alice」，彼此之间没有关联，各存各的。

Zep 存记忆是「网状」的。它把记忆拆成三层：

第一层是**情节（episode）**，就是原始的对话或文档，是没经过加工的事实源头。mem0 提炼完事实就把原始对话丢了，Zep 会留着，每条加工出来的信息都能溯源回到是哪段对话产生的。

第二层是**实体（entity）**，从对话里识别出来的人、公司、地点、产品这些，每个实体还带一份会不断更新的简介。

第三层是**关系（也叫事实）**，连接两个实体的一条边，写成一个三元组，比如「Alice -在职于-> Google」。这一条边，差不多就对应 mem0 里的一条记忆。

差别就在这里，mem0 的记忆之间没有连线，Zep 把实体之间的关系显式连成了图。

这带来一个 mem0 给不了的能力：**多跳查询**。比如「Alice 同事所在公司的总部在哪」，在图里就可以顺着边查询，因为 Alice、同事、公司、总部等实体在图结构中都有边连接；在 mem0 那种平铺的事实库里，这种关联查询很难通过向量搜索找到答案。

不过图结构只是第一个区别，Zep 更核心的设计在时间处理上。

## 双时间模型

mem0 怎么处理时间？它把绝对时间直接写进事实正文里，比如把「上个月搬的家」改写成「于 2026 年 5 月搬家」。只有一条时间线，而且揉在文字里。

Zep 不一样，它给**每条关系单独挂上时间字段，而且是两条独立的时间线**。这套设计有个学名叫双时间模型（bi-temporal）。

### 四个时间字段

两条时间线，一共四个时间点。

第一条是**现实世界时间线**，记录这件事在现实中的有效期：

- 生效时间（`valid_at`）：这个事实在现实里**什么时候开始为真**。
- 失效时间（`invalid_at`）：这个事实在现实里**什么时候不再为真**。

第二条是**系统认知时间线**，记录系统对这件事的处理过程：

- 录入时间（`created_at`）：系统**什么时候把这条关系记进库**。
- 作废时间（`expired_at`）：系统**什么时候把它标记为过时**。

后面的表格和示意都用这几个英文原名（`valid_at` / `invalid_at` / `created_at` / `expired_at`），你看 Zep 实际的数据时也是这套字段，对照着记。

为什么非要分两条？因为「事情在现实里发生的时间」和「系统知道这件事的时间」经常对不上。

你今天才告诉 Agent「我三个月前换工作了」，换工作这件事现实里三个月前就发生了，但系统是今天才知道的。这两个时间差了三个月。只有把两条线分开记，才能既回答「这事现实中啥时候发生的」，又回答「系统当时到底知不知道」。

光说有点抽象，下面用一个完整的例子把这四个字段走一遍。

### 一个完整的例子

场景里有三个实体：`Alice`、`Google`、`Apple`。我们只关心一种关系：`Alice -在职于-> 某公司`。跟着系统时间往前走，先后发生两件事。

**第一步，插入第一条事实**。

系统时间是 2024-01-10，Alice 跟 Agent 说：「我在 Google 上班，去年入职的。」

Zep 抽出一条关系边，记作 Edge1。它把「去年」按当前时间解析成 2023 年，于是这条边的四个时间是这样：

<table><thead><tr><th style="text-align: center;">字段</th><th style="text-align: center;">值</th><th style="text-align: center;">含义</th></tr></thead><tbody><tr><td style="text-align: center;"><code>fact</code></td><td style="text-align: center;">Alice 在职于 Google</td><td style="text-align: center;">事实本身</td></tr><tr><td style="text-align: center;"><code>valid_at</code></td><td style="text-align: center;">2023-01-01</td><td style="text-align: center;">生效时间，现实中 2023 年起为真</td></tr><tr><td style="text-align: center;"><code>invalid_at</code></td><td style="text-align: center;">空</td><td style="text-align: center;">失效时间，现实中还没结束</td></tr><tr><td style="text-align: center;"><code>created_at</code></td><td style="text-align: center;">2024-01-10</td><td style="text-align: center;">录入时间，系统此刻记下</td></tr><tr><td style="text-align: center;"><code>expired_at</code></td><td style="text-align: center;">空</td><td style="text-align: center;">作废时间，系统仍然有效</td></tr></tbody></table>

这会儿图里只有这一条边，一切正常。

**第二步，插入第二条事实，触发消解**。

系统时间来到 2024-06-15，Alice 又说：「我三个月前跳槽去了 Apple。」

系统先抽出一条新边 Edge2。把「三个月前」按当前的 2024-06-15 往前推，解析出生效时间是 2024-03-15。注意这里的错位：**跳槽这件事现实中三月就发生了，但系统六月才知道**。

<table><thead><tr><th style="text-align: center;">字段</th><th style="text-align: center;">值</th><th style="text-align: center;">含义</th></tr></thead><tbody><tr><td style="text-align: center;"><code>fact</code></td><td style="text-align: center;">Alice 在职于 Apple</td><td style="text-align: center;">事实本身</td></tr><tr><td style="text-align: center;"><code>valid_at</code></td><td style="text-align: center;">2024-03-15</td><td style="text-align: center;">生效时间，现实中三月就发生了</td></tr><tr><td style="text-align: center;"><code>invalid_at</code></td><td style="text-align: center;">空</td><td style="text-align: center;">失效时间，还没结束</td></tr><tr><td style="text-align: center;"><code>created_at</code></td><td style="text-align: center;">2024-06-15</td><td style="text-align: center;">录入时间，系统六月才录入</td></tr><tr><td style="text-align: center;"><code>expired_at</code></td><td style="text-align: center;">空</td><td style="text-align: center;">作废时间，仍然有效</td></tr></tbody></table>

接着是关键的一步。系统把这条新边和已有的 Edge1 一起交给大模型判断：一个人通常不会同时全职在两家公司，所以新边和 Edge1 **矛盾**了。

矛盾确认后，系统怎么处理旧的 Edge1？这正是 Zep 和 mem0 最大的分歧点。

mem0 的做法是「只增不改」：新旧两条矛盾记忆并排放着谁也不动，把消解矛盾的活儿推迟到查询时，让最终的模型自己判断。

Zep 的做法是**当场消解，但不删除旧的**。它回填 Edge1 的两个字段，注意这两个字段填的是不同的值：

```
Edge1.invalid_at = Edge2.valid_at = 2024-03-15
（失效时间。现实中，从 Alice 跳槽那一刻起，「在职于 Google」就不再为真了）

Edge1.expired_at = 当前系统时间 = 2024-06-15
（作废时间。系统是此刻才把这条边标记为过时的）

Edge1 本身保留在图里，不删
```

消解之后，图里两条边并存，但状态不同了：

<table><thead><tr><th style="text-align: center;">边</th><th style="text-align: center;"><code>valid_at</code>（生效）</th><th style="text-align: center;"><code>invalid_at</code>（失效）</th><th style="text-align: center;"><code>created_at</code>（录入）</th><th style="text-align: center;"><code>expired_at</code>（作废）</th></tr></thead><tbody><tr><td style="text-align: center;">Edge1（Google）</td><td style="text-align: center;">2023-01-01</td><td style="text-align: center;"><strong>2024-03-15</strong></td><td style="text-align: center;">2024-01-10</td><td style="text-align: center;"><strong>2024-06-15</strong></td></tr><tr><td style="text-align: center;">Edge2（Apple）</td><td style="text-align: center;">2024-03-15</td><td style="text-align: center;">空</td><td style="text-align: center;">2024-06-15</td><td style="text-align: center;">空</td></tr></tbody></table>

画成时间轴，两条线是错开的：

```
现实世界时间线（valid_at -> invalid_at）：
  2023 ────在 Google────|2024-03-15|────在 Apple────->
                         （跳槽真实发生）

系统认知时间线（created_at -> expired_at）：
  2024-01-10 ────只知道 Google────|2024-06-15|────才知道是 Apple────->
                                   （系统得知跳槽）
```

中间这三个月，现实里 Alice 已经在 Apple，但系统库里还以为她在 Google。这个错位记不下来，就是 mem0 那种单时间线的局限。

**第三步，三种查询**。

现在图里存着完整的历史，可以问三种不同的问题。

第一种，「Alice 现在在哪上班？」只要那些没被作废的边，Edge1 被作废了，排除掉，返回 Edge2，答案是 Apple。这是最常规的查询，要的是当前状态。

第二种，「Alice 在 2024 年 2 月在哪上班？」这是查历史。只看现实世界时间线：哪条边的生效时间早于二月、失效时间又晚于二月。Edge1 生效于 2023 年、失效于三月，正好覆盖二月，命中，答案是 Google。

第二种查询能成立，靠的就是 Zep「失效不删除」的设计。Edge1 虽然早被作废了，但它记录的那段史实「Alice 2023 年到 2024 年三月在 Google」还原样留着，查历史照样能查到。换成覆盖或只留最新的存法，这段历史就永远找不回来了。

第三种最有意思，「2024 年 4 月那个当下，系统库里当时以为 Alice 在哪？」这是查系统的历史认知，只看系统认知时间线：哪条边在四月那个时点已经录入、又还没被作废。

Edge1 一月录入、六月才作废，四月时它正当值，命中。Edge2 六月才录入，四月时根本还不存在。所以答案是 Google。

第二种和第三种查询，问的都是「2024 年 4 月」，答案却不一样：

<table><thead><tr><th style="text-align: center;">问的是「2024 年 4 月」</th><th style="text-align: center;">看哪条时间线</th><th style="text-align: center;">答案</th><th style="text-align: center;">为什么</th></tr></thead><tbody><tr><td style="text-align: center;">现实中 Alice 在哪</td><td style="text-align: center;">现实世界时间线</td><td style="text-align: center;"><strong>Apple</strong></td><td style="text-align: center;">她三月就真跳槽了</td></tr><tr><td style="text-align: center;">系统当时以为她在哪</td><td style="text-align: center;">系统认知时间线</td><td style="text-align: center;"><strong>Google</strong></td><td style="text-align: center;">系统六月才知道，四月还蒙在鼓里</td></tr></tbody></table>

这就是双时间模型的全部意义。「现实里发生了什么」和「系统当时以为发生了什么」是两件事，Zep 用两条时间线把它们分开存，所以两个问题都答得上来。

这个能力在需要复盘和审计的场景特别重要。比如事后追查「Agent 在五月给 Alice 推送 Google 内部活动，是不是出 bug 了」，答案是没出 bug，因为系统五月确实只知道她在 Google，按当时的认知这么推是对的。

mem0 只有揉进正文的一条时间，最多答得了前两种问题，第三种答不了。

## 底层原理

理解了双时间这个核心，再快速看一遍 Zep 内部的两个主要流程：怎么把对话存进图，怎么再查出来。

### 一段对话怎么变成图

往里塞一段对话，Zep 大致做这么几件事：

先用大模型从对话里**抽实体**，认出里面有 Alice、Google、Apple 这些实体。

然后**给实体去重**，判断这次提到的 Alice 和库里已有的 Alice 是不是同一个。先用简单的字符串比较，比如名字归一化后精确匹配、用哈希算法做模糊匹配，如果这些方法都拿不准时，才花钱调大模型来定夺。

接着**抽关系**，从对话里提取实体之间的事实三元组。比如从「我在 Google 上班」这句，抽出 `Alice -在职于-> Google` 这一条边，头实体 Alice、关系「在职于」、尾实体 Google。

再**解析时间**，把「上个月」「三个月前」这类相对说法，用对话发生的时间当参照，换算成绝对日期，填进生效、失效字段。还是「三个月前跳槽去了 Apple」这句，对话发生在 2024-06-15，往前推三个月，生效时间就落在 2024-03-15。

最后**消解矛盾**，也就是上面例子里那一步，让新事实把过时的旧边标记失效。

这套流程比 mem0 重不少。mem0 提炼一段对话基本就是一两次大模型调用，Zep 这边实体、关系、去重、消解每一步都可能要调大模型，一段对话存进去要调用很多次。换来的是一张结构化、带时间、可溯源的图。

### 怎么把记忆查出来

查询这边，Zep 用的是三路混合检索，比 mem0 更全：

一路是**语义检索**，跟 RAG 一样，把查询转成向量找语义最接近的，这路能搞定「换了说法也能匹配」。

一路是**关键词检索**，按字面精确匹配，专门补语义检索的短板，遇到人名、产品名、错误码这种必须逐字对上的查询更靠谱。

还有一路是**图遍历**，这是图结构独有的。从命中的节点出发，顺着边往外走几步，把关联的事实也一并查出来。

三路的结果汇到一起重新打分排序，取最相关的几条返回。查询的对象也不限于关系，实体、原始情节、甚至实体聚成的社区都能查。

这里说的是检索模块的完整能力。后面「如何使用」里那个最省事的 `search`，默认只跑语义和关键词两路、只返回关系，图遍历和查别的对象要用更完整的检索接口、指定配置才打开。

## 如何使用

原理讲完，看一眼实际怎么调。下面是示意代码，帮你建立直观印象（真要跑起来得先准备好图数据库和大模型，环境比 mem0 重，这里就不展开了）：

```
from graphiti_core import Graphiti

# 连上底层的图数据库
client = Graphiti(graph_uri, user, password)

# 传入一段对话，reference_time 是这段对话发生的时间
# 用来解析「三个月前」这类相对时间
await client.add_episode(
    name="对话片段",
    episode_body="我三个月前跳槽去了 Apple。",
    reference_time=datetime(2024, 6, 15),
    source_description="和 Alice 的聊天",
)

# 查相关的事实，默认走语义 + 关键词两路
results = await client.search("Alice 在哪上班")
```

用法上和 mem0 是对应的：`add_episode` 对应 mem0 的「存一段对话」，`search` 对应「查相关记忆」。区别在数据层面，存到数据库的是一张带时间线的图，而不是一批向量。

## 何时需要 Zep

必须说明，**大多数简单场景其实用不上 Zep**。

普通的个人助手、聊天机器人、coding agent，要的记忆无非是「用户叫什么」「喜欢什么口味」「习惯用什么技术栈」这类零散偏好。这种需求 mem0 完全够用，几行代码接进来，轻量又快，没必要为了精确的时间线去搭一整套图数据库和成倍的大模型调用。

那什么时候才轮到 Zep 出场？大概是这么几种情况：

事实**会随时间反复变化，而且你需要追踪变化过程**，关心「什么时候变的、变之前是什么」。比如病人的病史、用户的持仓、客户在 CRM 里的状态流转。

实体之间的**关系本身很重要**，需要顺着关系做多跳推理，而不只是查一条孤立的事实。

需要**回溯历史、做审计**，要能回答「系统在某个时间点基于什么信息做的决策」，上面那个跳槽例子的第三种查询就是这类。

一句话，mem0 适合「记住一堆零散事实」，Zep 适合「维护一张随时间演化、能回溯的关系网」。代价是 Zep 工程上重得多，所以不是你的 Agent 需要更强的记忆，而是你的场景真的需要时间线和关系推理时，才值得上 Zep。

两条主流的记忆路线到这就讲完了。

mem0 是可变的 RAG，把对话提炼成事实存成向量，靠语义检索召回，轻量好用，适合记零散偏好。

Zep（内核 Graphiti）是时序知识图谱，把记忆建成实体关系图，给每条事实挂上双时间，事实变化时旧的标记失效而不删除，因此能回溯任意历史时刻的状态，适合事实会演化、关系要推理、历史要审计的复杂场景。

它俩的根本差异，一是存储结构，平铺的向量还是结网的图；二是对时间的处理，单条揉进正文的时间还是两条独立的时间线。给自己的 Agent 选记忆方案时，照着这两点和你的实际场景对一下，就知道该用哪个了。
