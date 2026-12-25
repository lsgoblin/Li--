> 原文：[https://labuladong.online/zh/ai-coding/basics/workflow-vs-agent/](https://labuladong.online/zh/ai-coding/basics/workflow-vs-agent/)

# Workflow 和 Agent

> 一句话总结 如果每一步都能提前写死，就用 Workflow，按固定流程执行，稳定又好调试。如果需要模型边做边判断下一步该干什么，就用 Agent。

[实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 那篇我们用 80 行代码实现了一个编程 Agent，它能自主循环地读文件、改代码、跑测试，直到任务完成。

你可能经常看到另一个词：**Workflow**。Agent 和 Workflow 都能用 LLM 完成任务，它们之间到底有什么区别？各自适合什么场景？

这篇文章就来把这个问题讲清楚。

## Workflow 是什么

Workflow 的核心特征就一句话：**步骤是开发者预先定义好的，执行路径是确定的**。

和 Agent 的区别在于「谁来决定下一步做什么」。Agent 是模型自己在循环里判断下一步该调哪个工具，Workflow 是你提前把流程写死了，代码按顺序一步一步执行。

Workflow 里也可以用 LLM，但 LLM 只负责某些特定步骤的处理（比如「把这段英文总结成中文」），不负责决定流程走向。你可以把它理解为一条流水线，LLM 只是流水线上的一个工位，而不是流水线的调度员。

用前面文章的术语来说：Agent 是把 LLM 放进一个 `while` 循环里，让它自己决定下一步做什么；Workflow 是把每一步的执行顺序写死在代码里，不需要模型来决定流程走向。

Workflow 也可以有条件分支和循环（比如批量处理一个列表），但这些控制流都是开发者预先写好的，不是模型临时决定的。

举个带分支的例子：客服系统收到用户消息后，先用 LLM 做意图分类（退款、咨询、投诉），然后根据分类结果走不同的处理流程。这里 LLM 的作用只是打一个标签，走哪条分支、每条分支做什么，都是开发者事先定义好的。LLM 参与了决策，但只是在你划定的几个选项里选一个，不是自由发挥。

## 例子：GitHub Trending 日报

来看一个具体的例子。我们要实现一个自动化任务：每天抓取 GitHub Trending 页面的热门项目，用 LLM 总结成中文日报，保存到本地文件。

整个流程是这样的：

![原文示意图](../原文/资源/ad99197b9fe710cb176f.svg)

四个步骤里，其余三个都是普通代码就能搞定的（HTTP 请求、HTML 解析、文件写入），只有蓝色的第三步需要 LLM 参与。

这就是 Workflow 的典型特征：大部分步骤是固定的，LLM 只在需要「理解」或「生成」的环节介入。

下面是完整的实现代码。先安装依赖：

```
pip install requests beautifulsoup4 openai
```

保存为 `daily_report.py`：

```
import os
import requests
from bs4 import BeautifulSoup
from openai import OpenAI
from datetime import date

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

# --- 第一步：抓取 GitHub Trending 页面 ---
def fetch_trending():
    url = "https://github.com/trending?since=daily"
    # 模拟浏览器请求，避免被 GitHub 拒绝访问
    headers = {"User-Agent": "Mozilla/5.0"}
    response = requests.get(url, headers=headers)
    # 如果请求失败（如 404、500），直接抛出异常
    response.raise_for_status()
    return response.text

# --- 第二步：解析 HTML，提取项目信息 ---
# 下面的选择器（如 article.Box-row）是从 GitHub 页面的 HTML 结构里找到的
# 你不需要理解它们的语法，只要知道它们的作用是从页面里定位到对应的元素
def parse_repos(html):
    soup = BeautifulSoup(html, "html.parser")
    repos = []
    for article in soup.select("article.Box-row"):
        # 项目名（owner/repo 格式）
        link = article.select_one("h2 a")
        name = link["href"].strip("/") if link else "unknown"

        # 项目描述
        desc_tag = article.select_one("p.col-9")
        desc = desc_tag.text.strip() if desc_tag else "无描述"

        # 编程语言
        lang_tag = article.select_one('span[itemprop="programmingLanguage"]')
        lang = lang_tag.text.strip() if lang_tag else ""

        # 今日新增 star
        stars_tag = article.select_one("span.d-inline-block.float-sm-right")
        stars = stars_tag.text.strip() if stars_tag else ""

        repos.append(f"- {name} ({lang}) {stars}\n  {desc}")
    return repos

# --- 第三步：调用 LLM 生成中文摘要 ---
def summarize(repos):
    client = OpenAI(api_key=API_KEY, base_url=BASE_URL)
    # 只取前 15 个项目，避免文本太长、消耗过多 token
    repo_text = "\n".join(repos[:15])
    response = client.chat.completions.create(
        model="deepseek-flash",
        messages=[{
            "role": "user",
            "content": f"下面是今天 GitHub Trending 的热门项目列表，"
                       f"请用中文写一份简短的日报摘要，"
                       f"挑出最值得关注的 5 个项目，"
                       f"简要说明每个项目是做什么的、为什么值得关注。"
                       f"\n\n{repo_text}"
        }],
        # 关掉思考模式，总结任务不需要推理过程
        extra_body={"thinking": {"type": "disabled"}}
    )
    return response.choices[0].message.content

# --- 第四步：保存到本地文件 ---
def save_report(summary):
    filename = f"trending_{date.today()}.md"
    with open(filename, "w") as f:
        f.write(f"# GitHub Trending 日报 ({date.today()})\n\n")
        f.write(summary)
    print(f"日报已保存到 {filename}")

# --- 执行 Workflow ---
html = fetch_trending()
repos = parse_repos(html)
summary = summarize(repos)
save_report(summary)
```

[DeepSeek API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 通过环境变量注入，然后运行脚本：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python daily_report.py
```

注意最后四行：`fetch → parse → summarize → save`，一条直线走下来，没有任何分支和循环。每个函数做什么、执行顺序是什么，写代码的时候就已经完全确定了。

如果你想让它每天定时执行，用系统的 cron 定时任务就行：

```
# crontab -e 添加这一行，每天早上 9 点执行
0 9 * * * API_KEY="你的 API Key" BASE_URL="https://api.deepseek.com" python /path/to/daily_report.py
```

加上定时触发，这就是一个完整的 Workflow：固定的步骤、确定的执行顺序，LLM 只在需要的环节介入。

也许你会有这个感受：这不就是一段普通的 python 代码吗？

是的，所以说很多概念是炒作出来的，从程序员的视角来看，workflow 其实就是代码逻辑，只不过在某些步骤引入了 LLM，比简单的 if else 判断更「灵活」了。

## 同样的任务交给 Agent

如果把这个需求丢给 [前面实现的编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/)，会怎样？

你可能会对它说：「帮我抓取 GitHub Trending 的热门项目，总结成一份中文日报，保存到本地」。

Agent 当然能完成，但过程是不可预测的。它可能先用 `run_command` 执行 `curl` 抓取页面，也可能先 `write_file` 写一个 Python 脚本再执行。它可能用正则表达式解析 HTML，也可能装一个第三方库。日报的格式、文件名的命名规则，每次跑都可能不一样。

对于这种步骤固定的任务，Agent 的自主决策能力反而成了负担：**你不需要它「想办法」，你需要它「照着做」**。

而且成本差异很明显：Agent 每一步都要调用 LLM 来决策，消耗的 token 远比 Workflow 多。

Workflow 全程只调用了一次 LLM（总结环节），其余步骤零 token 消耗。

但反过来，如果任务本身就是模糊的，Workflow 就搞不定了，比如你说「这个函数跑得太慢了，帮我优化一下」，这就没法预定义步骤：

得先读代码理解逻辑，可能要加性能测量找到瓶颈，然后尝试一种优化方案，跑测试发现不对，换另一种方案再试。到底要读哪些文件、试几种方案、什么时候算优化到位了，这些你写代码的时候根本不知道，只有模型在执行过程中才能判断，这就是 Agent 最适合的场景。

## Workflow 工具

手写 Python 脚本是最直接的方式，但如果你的 Workflow 节点很多，就得考虑 逻辑复用、定时调度、失败重试等生产级能力，可以借助专门的工具。

前段时间 [n8n](https://github.com/n8n-io/n8n)、[dify](https://github.com/langgenius/dify/) 这种框架很火，它们其实就是把 workflow 显示成流程图，你可以在 UI 上拖拽节点来构建 workflow。它们也添加了 LLM 的支持，把 LLM 的能力封装成节点在流程图里使用。

我感觉这类工具就像低代码平台，主要还是面向非开发者，让不懂代码的人也能通过可视化的方式快速搭建 workflow。

对于开发者来说，拖拽 UI 真的不如写代码方便，毕竟代码是最灵活可控的，也方便复用和测试。

目前 [Prefect](https://www.prefect.io/) 是 Python 生态里比较流行的 Workflow 框架，用 `@flow` 和 `@task` [装饰器](https://labuladong.online/zh/programming-language/py/decorator-and-with/) 定义流程，自带定时调度和失败重试。

我们来演示一下这个框架的使用方法。先安装 Prefect：

```
pip install prefect
```

前面的日报脚本用 Prefect 改造，保存为 `daily_report_prefect.py`：

```
import os
import requests
from bs4 import BeautifulSoup
from openai import OpenAI
from datetime import date
from prefect import flow, task

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

# 加上 @task 装饰器，函数就变成了 Prefect 管理的任务节点
# retries=3 表示如果请求失败，自动重试最多 3 次
@task(retries=3)
def fetch_trending():
    url = "https://github.com/trending?since=daily"
    headers = {"User-Agent": "Mozilla/5.0"}
    response = requests.get(url, headers=headers)
    response.raise_for_status()
    return response.text

@task
def parse_repos(html):
    soup = BeautifulSoup(html, "html.parser")
    repos = []
    for article in soup.select("article.Box-row"):
        link = article.select_one("h2 a")
        name = link["href"].strip("/") if link else "unknown"
        desc_tag = article.select_one("p.col-9")
        desc = desc_tag.text.strip() if desc_tag else "无描述"
        lang_tag = article.select_one('span[itemprop="programmingLanguage"]')
        lang = lang_tag.text.strip() if lang_tag else ""
        stars_tag = article.select_one("span.d-inline-block.float-sm-right")
        stars = stars_tag.text.strip() if stars_tag else ""
        repos.append(f"- {name} ({lang}) {stars}\n  {desc}")
    return repos

@task
def summarize(repos):
    client = OpenAI(api_key=API_KEY, base_url=BASE_URL)
    repo_text = "\n".join(repos[:15])
    response = client.chat.completions.create(
        model="deepseek-flash",
        messages=[{
            "role": "user",
            "content": f"下面是今天 GitHub Trending 的热门项目列表，"
                       f"请用中文写一份简短的日报摘要，"
                       f"挑出最值得关注的 5 个项目，"
                       f"简要说明每个项目是做什么的、为什么值得关注。"
                       f"\n\n{repo_text}"
        }],
        extra_body={"thinking": {"type": "disabled"}}
    )
    return response.choices[0].message.content

@task
def save_report(summary):
    filename = f"trending_{date.today()}.md"
    with open(filename, "w") as f:
        f.write(f"# GitHub Trending 日报 ({date.today()})\n\n")
        f.write(summary)
    print(f"日报已保存到 {filename}")

# @flow 标记入口函数，Prefect 会自动追踪里面每个 @task 的执行状态
@flow
def daily_report():
    html = fetch_trending()
    repos = parse_repos(html)
    summary = summarize(repos)
    save_report(summary)

# 直接运行一次试试效果
daily_report()

# 如果想部署为定时任务，把上面的 daily_report() 换成下面这行：
# daily_report.serve(name="github-trending", cron="0 9 * * *")
```

运行脚本：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python daily_report_prefect.py
```

跑起来你会看到 Prefect 自动打印了每个 task 的执行状态：

```
21:05:32 | INFO | Flow run 'brainy-tortoise' - Beginning flow run for flow 'daily-report'
21:05:34 | INFO | Task run 'fetch_trending' - Finished in state Completed()
21:05:34 | INFO | Task run 'parse_repos' - Finished in state Completed()
21:05:59 | INFO | Task run 'summarize' - Finished in state Completed()
21:05:59 | INFO | Task run 'save_report' - Finished in state Completed()
21:06:00 | INFO | Flow run 'brainy-tortoise' - Finished in state Completed()
日报已保存到 trending_2026-03-30.md
```

和手搓版本的 Python 代码对比一下，逻辑完全一样，只是每个函数加了 `@task` 装饰器。

但你自动获得了任务状态追踪、失败重试、执行日志这些能力。如果 `fetch_trending` 遇到网络错误，Prefect 会自动重试最多 3 次，不用你写任何重试逻辑。如果把最后一行换成 `.serve(cron=...)`，它就变成一个常驻进程，每天定时自动跑。

所以对于开发者来说，workflow 开发框架的优势就是帮你把一些通用能力封装好了，对于大量节点的场景来说，比自己写的的脚本更可靠，更容易维护。

## 怎么选

判断标准很简单。**步骤能不能提前写死**？如果任务的每一步你都能明确定义出来（抓取→解析→总结→保存），输入输出的格式是确定的，那就用 Workflow。稳定、可预测、好调试，成本也更低。

**需不需要模型自己探索**？如果任务是开放式的，比如「帮我调试这个 bug」「分析一下这段代码的性能问题」，你没法提前知道需要哪些步骤，那就用 Agent。模型自己去读代码、提假设、验证、迭代，直到问题解决。

实际项目里两者经常配合使用，比如一个代码审查系统：

外层是 Workflow（收到 PR → 拉取 diff → 调用审查 → 发评论），但「调用审查」这一步内部可能是一个甚至多个 Agent 在自主地反复阅读代码、查找上下文、组织评审意见。Workflow 负责可预测的编排，Agent 负责需要智能判断的环节。
