> 原文：[https://labuladong.online/zh/ai-coding/llm/lora-fine-tuning/](https://labuladong.online/zh/ai-coding/llm/lora-fine-tuning/)

# 动手用 LoRA 微调模型

[动手跑通 LLM 推理的全流程](https://labuladong.online/zh/ai-coding/llm/inference-process/) 里，我们已经用 Transformers 加载 Qwen3 0.6B，走完了从 Chat Template、tokenizer 到 `model.generate` 的完整推理流程。那次运行只读取模型权重完成计算，整个过程中没有修改任何参数。

如果我们希望模型学会一个具体任务，程序还需要做什么？

假设我们正在开发一个客服系统，希望让大模型自动阅读用户工单，再决定它应该交给哪个团队进行处理。用户可以输入任意自然语言，分类器则必须输出类似这样的 JSON 结构：

```
{"route":"billing","priority":"high"}
```

`route` 只能是 `account`、`billing`、`bug`、`feature`、`unknown` 中的一个，`priority` 只能是 `high`、`medium`、`low` 中的一个。无论用户写的是「银行卡扣了两次钱」，还是「为什么收不到登录验证码」，模型都不应该输出解释、Markdown 或其他字段。

最直接的实现方式是在每次请求前加上 ：

```
你是本学习平台的客服工单分类器。根据工单明确提供的信息，
分别判断 route 和 priority，只输出一行 JSON。

route：billing 表示本平台的订单、付款、订阅计费、退款或票据问题；
account 表示注册、登录、身份验证、个人资料或账号安全问题；
bug 表示其他已有产品功能的异常；feature 表示新增能力的建议；
unknown 表示无法确定上述业务类别，或与本产品无关的请求。
已有能力失效按对应业务分类，不算新增功能。

priority：明确的资金错误、账号安全风险、数据丢失、隐私泄漏，
或整个服务不可用为 high；没有上述风险，但必要操作实际受阻为 medium；
咨询、仅外观问题、新功能建议为 low。
单个功能或个人登录受阻不等于整个服务不可用。
「很急」等措辞本身不提高优先级。
类别不明仍按明确描述的影响判优先级，影响也不明则用 low。

不要补充工单没有说的风险。
输出字段固定为 route、priority，不加其他字段、空格或解释。
格式示例：{"route":"billing","priority":"high"}。
```

除了这些抽象规则，我们还可以在 Prompt 里加入几组具体示例，告诉模型每种工单应该分到哪个队列、使用什么优先级。有了这些参考，模型就更容易理解各个分类之间的边界。

这种在 Prompt 里加入少量示例的方法有一个专业术语，叫作 [Few-shot](https://ai.google.dev/gemini-api/docs/prompting-strategies)。

本文使用的 5 条示例保存在项目的  中：

```
参考示例：

工单：同一笔订单被扣了两次钱。
输出：{"route":"billing","priority":"high"}

工单：登录验证码一直收不到。
输出：{"route":"account","priority":"medium"}

工单：某篇文章打开后正文一片空白，其他文章能正常阅读。
输出：{"route":"bug","priority":"medium"}

工单：希望增加离线阅读功能。
输出：{"route":"feature","priority":"low"}

工单：我想咨询商务合作。
输出：{"route":"unknown","priority":"low"}
```

问题在于，这些规则和示例只是临时放在上下文中，每处理一条新工单都要重新发送一遍。随着业务发展，新的分类边界、优先级规则和失败样本还会不断加入，System Prompt 很容易从几行说明变成一份越来越长的案例手册。

Prompt 膨胀会带来三个直接问题：

- 输入 token 变多，会增加推理延迟和调用成本。
- 大量固定示例会占用上下文窗口，留给真实工单和后续对话的空间变少。
- Prompt 变长后，模型可能难以稳定找到当前工单需要的分类边界。[Lost in the Middle](https://arxiv.org/abs/2307.03172) 的实验发现，相关信息位于长上下文中间时，模型表现会明显下降。

微调提供了另一条路：把这些「工单 + 正确答案」变成训练数据，用它们更新模型参数。这样每次请求只需发送简短的任务说明和当前工单，不必重复塞入大量案例。

最直接的全参数微调会更新基础模型的全部权重。可是 Qwen3 原本已经会理解中文、生成 JSON，我们只需要让它学会这套业务里的分类边界。为了这点新规则更新接近 6 亿个参数，训练和保存的成本都很高。

所以接下来我们就看看 [LoRA（Low-Rank Adaptation）](https://arxiv.org/abs/2106.09685) 这个方案。**它保留基础模型原有的权重，额外挂载一个很小的 Adapter，只训练 Adapter 里面的参数**。

和全参数微调相比，LoRA 需要训练的参数更少，训练和保存成本都更低。训练完成后，推理时把 Adapter 和基础模型一起加载即可。

在这个客服任务中，Adapter 会学习 route、priority 和 JSON 输出格式。下面我们就用同一个 Qwen3 0.6B，依次测试三种方案：只有 Prompt、Prompt + Few-shot、LoRA 微调。

## 先设计对比实验

**首先一个原则，训练集和测试集不能混在一起**。如果模型训练时已经看过测试工单和正确答案，最后的高分只能说明它记住了这些数据。

本文准备了 175 条带标准答案的工单，分成三份：

<table><thead><tr><th style="text-align: center;">文件</th><th style="text-align: center;">数量</th><th style="text-align: center;">用途</th></tr></thead><tbody><tr><td style="text-align: center;"></td><td style="text-align: center;">100</td><td style="text-align: center;">更新 LoRA 参数</td></tr><tr><td style="text-align: center;"></td><td style="text-align: center;">25</td><td style="text-align: center;">每轮训练后计算 loss，选出最佳 checkpoint</td></tr><tr><td style="text-align: center;"></td><td style="text-align: center;">50</td><td style="text-align: center;">只做最终评测</td></tr></tbody></table>

训练集是练习题，模型会根据它更新参数；验证集用来检查每轮训练的效果，不参与参数更新；测试集是最后的考试，训练程序不会读取。

例如， 的第一条数据是：

```
用户输入：订单确认的是人民币金额，实际却按同样数字扣了美元。
标准答案：{"route":"billing","priority":"high"}
```

这个任务只看**完全匹配率**：模型输出必须和标准答案完全相同。`route` 或 `priority` 分错、多一段解释、字段顺序不同，都算失败。

三份数据的工单文本互不重复，测试集中的五种 route 各有 10 条。三种方案使用数据的方式如下：

<table><thead><tr><th style="text-align: center;">方案</th><th style="text-align: center;">学习分类规则的方式</th></tr></thead><tbody><tr><td style="text-align: center;">只有 Prompt</td><td style="text-align: center;">只通过自然语言描述分类规则</td></tr><tr><td style="text-align: center;">Prompt + Few-shot</td><td style="text-align: center;">通过自然语言描述分类规则，同时加入 5 条示例便于模型理解</td></tr><tr><td style="text-align: center;">LoRA</td><td style="text-align: center;">使用 100 条训练数据和 25 条验证数据训练 Adapter</td></tr></tbody></table>

三种方案使用同一份 50 条工单的测试集，测试结果的关键指标如下：

<table><thead><tr><th style="text-align: center;">方案</th><th style="text-align: center;">平均输入 token</th><th style="text-align: center;">50 次请求总 token（输入 + 输出）</th><th style="text-align: center;">完全匹配数</th><th style="text-align: center;">完全匹配率</th></tr></thead><tbody><tr><td style="text-align: center;">只有 Prompt</td><td style="text-align: center;">285.3</td><td style="text-align: center;">14,767</td><td style="text-align: center;">25 / 50</td><td style="text-align: center;">50%</td></tr><tr><td style="text-align: center;">Prompt + Few-shot</td><td style="text-align: center;">400.3</td><td style="text-align: center;">20,515</td><td style="text-align: center;">28 / 50</td><td style="text-align: center;">56%</td></tr><tr><td style="text-align: center;">LoRA</td><td style="text-align: center;">285.3</td><td style="text-align: center;">14,765</td><td style="text-align: center;">41 / 50</td><td style="text-align: center;">82%</td></tr></tbody></table>

完整实验代码如下：

<div class="my-6" data-playground-id="lora" data-project-container="true" data-project-slug="lora-small-model"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="LoRA 微调 Qwen3 0.6B 完整项目">LoRA 微调 Qwen3 0.6B 完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="evaluate.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="evaluate.py">evaluate.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ2b ͼ16 ͼ27 ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 974px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">99</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 14px;">2</div><div class="cm-gutterElement" style="height: 14px;">3</div><div class="cm-gutterElement" style="height: 14px;">4</div><div class="cm-gutterElement" style="height: 14px;">5</div><div class="cm-gutterElement" style="height: 14px;">6</div><div class="cm-gutterElement" style="height: 14px;">7</div><div class="cm-gutterElement" style="height: 14px;">8</div><div class="cm-gutterElement" style="height: 14px;">9</div><div class="cm-gutterElement" style="height: 14px;">10</div><div class="cm-gutterElement" style="height: 14px;">11</div><div class="cm-gutterElement" style="height: 14px;">12</div><div class="cm-gutterElement" style="height: 14px;">13</div><div class="cm-gutterElement" style="height: 14px;">14</div><div class="cm-gutterElement" style="height: 14px;">15</div><div class="cm-gutterElement" style="height: 14px;">16</div><div class="cm-gutterElement" style="height: 14px;">17</div><div class="cm-gutterElement" style="height: 14px;">18</div><div class="cm-gutterElement" style="height: 14px;">19</div><div class="cm-gutterElement" style="height: 14px;">20</div><div class="cm-gutterElement" style="height: 14px;">21</div><div class="cm-gutterElement" style="height: 14px;">22</div><div class="cm-gutterElement" style="height: 14px;">23</div><div class="cm-gutterElement" style="height: 14px;">24</div><div class="cm-gutterElement" style="height: 14px;">25</div><div class="cm-gutterElement" style="height: 14px;">26</div><div class="cm-gutterElement" style="height: 14px;">27</div><div class="cm-gutterElement" style="height: 14px;">28</div><div class="cm-gutterElement" style="height: 14px;">29</div><div class="cm-gutterElement" style="height: 14px;">30</div><div class="cm-gutterElement" style="height: 14px;">31</div><div class="cm-gutterElement" style="height: 14px;">32</div><div class="cm-gutterElement" style="height: 14px;">33</div><div class="cm-gutterElement" style="height: 14px;">34</div><div class="cm-gutterElement" style="height: 14px;">35</div><div class="cm-gutterElement" style="height: 14px;">36</div><div class="cm-gutterElement" style="height: 14px;">37</div><div class="cm-gutterElement" style="height: 14px;">38</div><div class="cm-gutterElement" style="height: 14px;">39</div><div class="cm-gutterElement" style="height: 14px;">40</div><div class="cm-gutterElement" style="height: 14px;">41</div><div class="cm-gutterElement" style="height: 14px;">42</div><div class="cm-gutterElement" style="height: 14px;">43</div><div class="cm-gutterElement" style="height: 14px;">44</div><div class="cm-gutterElement" style="height: 14px;">45</div><div class="cm-gutterElement" style="height: 14px;">46</div><div class="cm-gutterElement" style="height: 14px;">47</div><div class="cm-gutterElement" style="height: 14px;">48</div><div class="cm-gutterElement" style="height: 14px;">49</div><div class="cm-gutterElement" style="height: 14px;">50</div><div class="cm-gutterElement" style="height: 14px;">51</div><div class="cm-gutterElement" style="height: 14px;">52</div><div class="cm-gutterElement" style="height: 14px;">53</div><div class="cm-gutterElement" style="height: 14px;">54</div><div class="cm-gutterElement" style="height: 14px;">55</div><div class="cm-gutterElement" style="height: 14px;">56</div><div class="cm-gutterElement" style="height: 14px;">57</div><div class="cm-gutterElement" style="height: 14px;">58</div><div class="cm-gutterElement" style="height: 14px;">59</div><div class="cm-gutterElement" style="height: 14px;">60</div><div class="cm-gutterElement" style="height: 14px;">61</div><div class="cm-gutterElement" style="height: 14px;">62</div><div class="cm-gutterElement" style="height: 14px;">63</div><div class="cm-gutterElement" style="height: 14px;">64</div><div class="cm-gutterElement" style="height: 14px;">65</div><div class="cm-gutterElement" style="height: 14px;">66</div><div class="cm-gutterElement" style="height: 14px;">67</div><div class="cm-gutterElement" style="height: 14px;">68</div><div class="cm-gutterElement" style="height: 14px;">69</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;"></div><div class="cm-gutterElement" style="height: 14px; margin-top: 252px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 224px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 126px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 140px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ18">import</span> <span class="ͼ19">argparse</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">json</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">os</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">os</span><span class="ͼ1e">.</span><span class="ͼ19">environ</span><span class="ͼ1e">.</span><span class="ͼ1c">setdefault</span><span class="ͼ1e">(</span><span class="ͼ1g">"TOKENIZERS_PARALLELISM"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"false"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">torch</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">transformers</span> <span class="ͼ18">import</span> <span class="ͼ19">set_seed</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">dataset</span> <span class="ͼ18">import</span> <span class="ͼ19">load_examples</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">modeling</span> <span class="ͼ18">import</span> <span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">generate_route</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">load_inference_model</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">load_tokenizer</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">select_device</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">settings</span> <span class="ͼ18">import</span> <span class="ͼ19">DEFAULT_MODEL_ID</span><span class="ͼ1e">,</span> <span class="ͼ19">DEFAULT_OUTPUT_DIR</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">parse_args</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">parser</span> <span class="ͼ1e">=</span> <span class="ͼ19">argparse</span><span class="ͼ1e">.</span><span class="ͼ1c">ArgumentParser</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">parser</span><span class="ͼ1e">.</span><span class="ͼ1c">add_argument</span><span class="ͼ1e">(</span><span class="ͼ1g">"mode"</span><span class="ͼ1e">,</span> <span class="ͼ19">choices</span><span class="ͼ1e">=</span><span class="ͼ1e">[</span><span class="ͼ1g">"prompt"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"few-shot"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"lora"</span><span class="ͼ1e">]</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">parser</span><span class="ͼ1e">.</span><span class="ͼ1c">parse_args</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">evaluate</span><span class="ͼ1e">(</span><span class="ͼ19">mode</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">prompt_mode</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"few-shot"</span> <span class="ͼ18">if</span> <span class="ͼ19">mode</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"few-shot"</span> <span class="ͼ18">else</span> <span class="ͼ1g">"rules"</span></div><div class="cm-line"> <span class="ͼ19">adapter_path</span> <span class="ͼ1e">=</span> <span class="ͼ19">DEFAULT_OUTPUT_DIR</span> <span class="ͼ18">if</span> <span class="ͼ19">mode</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"lora"</span> <span class="ͼ18">else</span> <span class="ͼ17">None</span></div><div class="cm-line"> <span class="ͼ1c">set_seed</span><span class="ͼ1e">(</span><span class="ͼ1d">42</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">torch</span><span class="ͼ1e">.</span><span class="ͼ1c">set_num_threads</span><span class="ͼ1e">(</span><span class="ͼ1d">4</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">device</span> <span class="ͼ1e">=</span> <span class="ͼ1c">select_device</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">test_cases</span> <span class="ͼ1e">=</span> <span class="ͼ1c">load_examples</span><span class="ͼ1e">(</span><span class="ͼ1g">"test"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">tokenizer</span> <span class="ͼ1e">=</span> <span class="ͼ1c">load_tokenizer</span><span class="ͼ1e">(</span><span class="ͼ19">DEFAULT_MODEL_ID</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">model</span> <span class="ͼ1e">=</span> <span class="ͼ1c">load_inference_model</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">DEFAULT_MODEL_ID</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">device</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">adapter_path</span><span class="ͼ1e">=</span><span class="ͼ19">adapter_path</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 三种方案共用同一份测试集，只改变 Prompt 和 Adapter</span></div><div class="cm-line"> <span class="ͼ19">exact_matches</span> <span class="ͼ1e">=</span> <span class="ͼ1d">0</span></div><div class="cm-line"> <span class="ͼ19">token_usage</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span><span class="ͼ1g">"input_tokens"</span>: <span class="ͼ1d">0</span><span class="ͼ1e">,</span> <span class="ͼ1g">"output_tokens"</span>: <span class="ͼ1d">0</span><span class="ͼ1e">,</span> <span class="ͼ1g">"total_tokens"</span>: <span class="ͼ1d">0</span><span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">test_case</span> <span class="ͼ17">in</span> <span class="ͼ19">test_cases</span>:</div><div class="cm-line"> <span class="ͼ19">prediction</span><span class="ͼ1e">,</span> <span class="ͼ19">usage</span> <span class="ͼ1e">=</span> <span class="ͼ1c">generate_route</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">model</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">test_case</span><span class="ͼ1e">.</span><span class="ͼ19">ticket</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">device</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">prompt_mode</span><span class="ͼ1e">=</span><span class="ͼ19">prompt_mode</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">return_usage</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">exact_matches</span> <span class="ͼ1e">+=</span> <span class="ͼ1c">int</span><span class="ͼ1e">(</span><span class="ͼ19">prediction</span> <span class="ͼ1e">==</span> <span class="ͼ19">test_case</span><span class="ͼ1e">.</span><span class="ͼ19">answer</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">name</span><span class="ͼ1e">,</span> <span class="ͼ19">count</span> <span class="ͼ17">in</span> <span class="ͼ19">usage</span><span class="ͼ1e">.</span><span class="ͼ1c">items</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">token_usage</span><span class="ͼ1e">[</span><span class="ͼ19">name</span><span class="ͼ1e">]</span> <span class="ͼ1e">+=</span> <span class="ͼ19">count</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ19">summary</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span></div><div class="cm-line"> <span class="ͼ1g">"mode"</span>: <span class="ͼ19">mode</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"average_input_tokens"</span>: <span class="ͼ19">token_usage</span><span class="ͼ1e">[</span><span class="ͼ1g">"input_tokens"</span><span class="ͼ1e">]</span> <span class="ͼ1e">/</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">test_cases</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"input_tokens"</span>: <span class="ͼ19">token_usage</span><span class="ͼ1e">[</span><span class="ͼ1g">"input_tokens"</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"total_tokens"</span>: <span class="ͼ19">token_usage</span><span class="ͼ1e">[</span><span class="ͼ1g">"total_tokens"</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"exact_matches"</span>: <span class="ͼ1g">f"</span><span class="ͼ1e">{</span><span class="ͼ19">exact_matches</span><span class="ͼ1e">}</span><span class="ͼ1g">/</span><span class="ͼ1e">{</span><span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">test_cases</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"exact_match_rate"</span>: <span class="ͼ19">exact_matches</span> <span class="ͼ1e">/</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">test_cases</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ19">json</span><span class="ͼ1e">.</span><span class="ͼ1c">dumps</span><span class="ͼ1e">(</span><span class="ͼ19">summary</span><span class="ͼ1e">,</span> <span class="ͼ19">ensure_ascii</span><span class="ͼ1e">=</span><span class="ͼ17">False</span><span class="ͼ1e">,</span> <span class="ͼ19">indent</span><span class="ͼ1e">=</span><span class="ͼ1d">2</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">if</span> <span class="ͼ19">__name__</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"__main__"</span>:</div><div class="cm-line"> <span class="ͼ1c">evaluate</span><span class="ͼ1e">(</span><span class="ͼ1c">parse_args</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ19">mode</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 40.1719px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

几个脚本文件的作用如下：

```
lora-small-model/
├── data/         # 训练集、验证集和测试集
├── evaluate.py   # 评测 prompt、few-shot 或 lora
├── train.py      # 训练 LoRA Adapter
└── generate.py   # 用训练好的 Adapter 分类新工单
```

`evaluate.py` 接收 `prompt`、`few-shot` 或 `lora` 三个参数，每次只运行一种方案，并把结果直接打印到终端。

本文使用 Hugging Face 上的 [Qwen3 0.6B](https://huggingface.co/Qwen/Qwen3-0.6B)，因为它足够小，适合在个人电脑上复现，同时可以走完模型加载、Chat Template、训练和 Adapter 保存的完整流程。

## 准备运行环境

把上面的完整项目下载到本地，进入项目目录：

```
cd lora-small-model
```

项目的 `requirements.txt` 已经固定了这次实测的依赖版本：

```
torch==2.5.1
transformers==4.51.3
peft==0.15.2
accelerate==1.6.0
numpy==2.2.6
tokenizers==0.21.4
```

和 [动手跑通 LLM 推理的全流程](https://labuladong.online/zh/ai-coding/llm/inference-process/) 一样，本文用 [uv](https://docs.astral.sh/uv/getting-started/installation/) 启动脚本，它会自动准备 Python 3.10 和上面这些依赖：

```
uv run --python 3.10 --with-requirements requirements.txt <脚本> <参数>
```

第一次加载模型时，Transformers 会从 Hugging Face 下载大约 1.5GB 的权重和 tokenizer 文件。如果你已经运行过 [动手跑通 LLM 推理的全流程](https://labuladong.online/zh/ai-coding/llm/inference-process/) 的配套项目，这些文件应该已经在本机缓存里，不需要重复下载。

代码会依次选择 CUDA、Apple MPS 和 CPU。本文的结果来自一台 36GB 内存的 Apple M4 Max，使用 MPS 训练。

## 三种方案共用的评测流程

三次实验都运行 ，只是传入的参数不同：

<table><thead><tr><th style="text-align: center;">参数</th><th style="text-align: center;">Prompt 内容</th><th style="text-align: center;">Adapter</th></tr></thead><tbody><tr><td style="text-align: center;"><code>prompt</code></td><td style="text-align: center;">分类规则</td><td style="text-align: center;">不加载</td></tr><tr><td style="text-align: center;"><code>few-shot</code></td><td style="text-align: center;">分类规则 + 5 个示例</td><td style="text-align: center;">不加载</td></tr><tr><td style="text-align: center;"><code>lora</code></td><td style="text-align: center;">分类规则</td><td style="text-align: center;">加载 <code>outputs/lora-adapter/</code></td></tr></tbody></table>

`mode` 先被转换成 Prompt 类型和 Adapter 路径：

```
# 根据参数选择 Prompt 和 Adapter
prompt_mode = "few-shot" if mode == "few-shot" else "rules"
adapter_path = DEFAULT_OUTPUT_DIR if mode == "lora" else None
```

接下来固定读取同一份测试集，加载同一个基础模型和 tokenizer。`lora` 模式会多传入一个 `adapter_path`：

```
# 固定读取同一份测试集，再按参数加载 Adapter
device = select_device()
test_cases = load_examples("test")
tokenizer = load_tokenizer(DEFAULT_MODEL_ID)
model = load_inference_model(
    DEFAULT_MODEL_ID,
    device,
    adapter_path=adapter_path,
)
```

每条工单随后进入 [动手跑通 LLM 推理的全流程](https://labuladong.online/zh/ai-coding/llm/inference-process/) 讲过的推理链路。 会组装消息，再依次执行 Chat Template、`model.generate` 和 decode，返回预测结果和 token 用量。

公共评测循环会重复这一步 50 次，累计完全匹配数和 token 用量，最后把汇总结果直接打印到终端：

```
exact_matches = 0
token_usage = {"input_tokens": 0, "output_tokens": 0, "total_tokens": 0}
for test_case in test_cases:
    # 使用同一份测试集逐条生成预测
    prediction, usage = generate_route(
        model,
        tokenizer,
        test_case.ticket,
        device,
        prompt_mode=prompt_mode,
        return_usage=True,
    )
    # 计算正确的条数
    exact_matches += int(prediction == test_case.answer)
    # 累计 token 消耗
    for name, count in usage.items():
        token_usage[name] += count

# 汇总当前模式的评测结果
summary = {
    "mode": mode,
    "average_input_tokens": token_usage["input_tokens"] / len(test_cases),
    "input_tokens": token_usage["input_tokens"],
    "total_tokens": token_usage["total_tokens"],
    "exact_matches": f"{exact_matches}/{len(test_cases)}",
    "exact_match_rate": exact_matches / len(test_cases),
}
print(json.dumps(summary, ensure_ascii=False, indent=2))
```

## 方案一：只有 Prompt

第一阶段只使用开头的 。 组装出的消息等价于：

```
# System Prompt 保存分类规则，待判断的工单作为用户消息
messages = [
    {"role": "system", "content": SYSTEM_PROMPT},
    {"role": "user", "content": ticket},
]
```

指定 `prompt` 模式运行：

```
uv run --python 3.10 --with-requirements requirements.txt evaluate.py prompt
```

在我的 MacBook 上实测得到输出：

```
{
  "mode": "prompt",
  "average_input_tokens": 285.3,
  "input_tokens": 14265,
  "total_tokens": 14767,
  "exact_matches": "25/50",
  "exact_match_rate": 0.5
}
```

有 25 条工单完全正确，第一阶段的完全匹配率是 50%。`input_tokens` 是 50 次请求实际输入模型的 token 之和，`total_tokens` 再加上模型生成的 token。

## 方案二：Prompt + Few-shot

公共评测流程不变，第二阶段只把开头展示的 5 个示例加进 System Prompt。这些示例和 50 条测试工单没有重复，也不会更新模型参数。

会把它们拼进消息：

```
system_prompt = SYSTEM_PROMPT

# 把 5 条示例拼进 System Prompt
if prompt_mode == "few-shot":
    examples = "\n".join(
        f"工单：{example_ticket}\n输出：{example_answer}"
        for example_ticket, example_answer in FEW_SHOT_EXAMPLES
    )
    system_prompt = f"{SYSTEM_PROMPT}\n\n参考示例：\n{examples}"

# 当前待分类工单仍然作为用户消息
messages = [
    {"role": "system", "content": system_prompt},
    {"role": "user", "content": ticket},
]
```

指定 `few-shot` 模式运行：

```
uv run --python 3.10 --with-requirements requirements.txt evaluate.py few-shot
```

我在 MPS 上实测得到：

```
{
  "mode": "few-shot",
  "average_input_tokens": 400.3,
  "input_tokens": 20015,
  "total_tokens": 20515,
  "exact_matches": "28/50",
  "exact_match_rate": 0.56
}
```

其中 28 / 50 条工单完全正确，完全匹配率提高到 56%。代价是 5 个示例每次都要重新发送：平均输入从 285.3 个 token 增加到 400.3 个，50 条工单的总 token 从 14,767 增加到 20,515。

## 方案三：LoRA 微调

### LoRA 做了什么

[动手跑通 LLM 推理的全流程](https://labuladong.online/zh/ai-coding/llm/inference-process/) 讲过，注意力中的 `q_proj`、`k_proj`、`v_proj` 会用权重矩阵 `W`，把 token 当前的 1024 维向量 `x` 转换成 `Q`、`K`、`V`：

全参数微调会直接修改原有权重矩阵 `W`，而 LoRA 保持 `W` 不变，只在选中的线性层旁增加修正支路。

LoRA 可以改造不同的线性层。这个示例沿用经典方案，只改造 `q_proj` 和 `v_proj`：

图中橙色的 `A`、`B` 是新增的小矩阵，带锁的原参数保持冻结。同一份输入 `x` 会同时经过原矩阵 `W` 和 `A -> B` 支路，两边的结果相加后再交给注意力头。

`k_proj`、Concat 后的 Linear 和 FFN 都不改。模型共有 28 层，每一层的 `q_proj` 和 `v_proj` 都会各自添加一对独立的 `A`、`B`，不同层之间不会共享。

训练时只更新这些 `A`、`B` 矩阵，可训练参数远少于全参数微调。

### A、B 矩阵如何训练

训练数据中，每条工单都配有正确答案。模型读取工单后，会逐个 token 预测答案。

程序把模型的预测和正确答案进行比较，用 **loss（损失）** 表示两者的差距。正确答案的预测概率越高，loss 就越小。

接着，程序通过反向传播计算参数应该怎么调整，才能让 loss 降低。基础模型的 `W` 被冻结，所以优化器只会更新 `A` 和 `B`。

这个过程在所有训练数据上重复多轮，`A`、`B` 就逐渐学会针对当前任务修正基础模型的输出。

## 训练和推理代码

对应到代码，完整流程就是把工单和答案转成训练 token，给基础模型加上 LoRA，训练并保存 Adapter，最后重新加载基础模型和 Adapter 完成推理。

### 把工单变成训练 token

前面的  中，每条数据都是「工单 + 正确 JSON」。

模型不会直接训练 JSONL，程序要先把它们组成 system、user、assistant 三条消息，再按照 Qwen 自带的 Chat Template 转成 token。

先编码 Prompt，再编码带正确答案的完整对话：

```
# 先编码不包含标准答案的 Prompt
prompt_ids = tokenizer.apply_chat_template(
    messages,
    tokenize=True,
    add_generation_prompt=True,
    enable_thinking=False,
)

# 再编码包含标准答案的完整对话
full_ids = tokenizer.apply_chat_template(
    messages + [{"role": "assistant", "content": example.answer}],
    tokenize=True,
    add_generation_prompt=False,
    enable_thinking=False,
)
```

`prompt_ids` 到 assistant 开始回答的位置为止，`full_ids` 再追加正确答案。`full_ids[len(prompt_ids):]` 就是我们希望模型学习的正确 JSON 分类。

训练时，我们把 Prompt 部分对应的 `labels` 设为 `-100`：

```
# Prompt 对应的 label 设为 -100
# 正确答案部分保留真实的 token ID
labels = [-100] * len(prompt_ids) + full_ids[len(prompt_ids) :]
```

这是 [PyTorch 交叉熵损失](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html) 的约定：`label` 为 `-100` 的位置会被忽略。

简单说，就是训练时只根据答案部分的 loss 更新 `A`、`B`，让模型的输出更接近正确答案。

### 配置 LoRA

[PEFT](https://huggingface.co/docs/peft/main/en/quicktour) 是 Hugging Face 提供的参数高效微调工具库。它会按照配置把 LoRA 的 `A`、`B` 加到基础模型中，并冻结原有参数，我们不用手动修改模型结构。

项目中的  先创建 `LoraConfig`，再用 `get_peft_model` 把配置应用到基础模型：

```
# 只在注意力层的 q_proj 和 v_proj 上挂载 LoRA
config = LoraConfig(
    r=rank,
    lora_alpha=alpha,
    lora_dropout=dropout,
    target_modules=["q_proj", "v_proj"],
    bias="none",
    task_type="CAUSAL_LM",
)

# 冻结基础权重，只让 Adapter 参数参与训练
model = get_peft_model(model, config)
```

讲几个关键参数的作用：

- `target_modules`：给哪些线性层添加 LoRA，这里是 `q_proj` 和 `v_proj`。
- `r`：`A`、`B` 的中间维度。本文设为 8，以第 0 层 `q_proj` 为例，输入经过 `A`、`B` 时会按 `1024 -> 8 -> 2048` 变化。中间维度很小，所以称为「低秩」；`r` 越大，可训练参数越多。
- `lora_alpha`：控制 LoRA 修正量的强度。
- `lora_dropout`：训练时随机丢弃一小部分信号，减少过拟合。

本文使用 `r=8`、`lora_alpha=16`、`lora_dropout=0.05`。`bias="none"` 表示不训练偏置参数，`task_type="CAUSAL_LM"` 表示这是一个文本生成任务。

添加 LoRA 相关配置后，程序会确认基础模型已经冻结，再由  统计参数量：

```
{"trainable":1146880,"total":597196800,"trainable_percent":0.19204389574759945}
```

可以看到，真正参加训练的参数远少于模型总参数。

### 开始训练

训练器的关键参数在  中：

```
training_args = TrainingArguments(
    output_dir=str(args.output_dir),

    # 控制训练轮数、batch 和学习率
    num_train_epochs=args.epochs,
    per_device_train_batch_size=args.batch_size,
    per_device_eval_batch_size=args.batch_size,
    gradient_accumulation_steps=args.gradient_accumulation_steps,
    learning_rate=args.learning_rate,

    # 每轮结束后评测，最后恢复最佳 checkpoint
    eval_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
    metric_for_best_model="eval_loss",
    greater_is_better=False,
)
```

这个小实验使用 batch size 1，累积 4 步梯度，学习率 `2e-4`，固定随机种子 42，共训练 4 个 epoch。batch size、梯度累积、学习率和 epoch 的含义会在后面的训练原理章节详细讲解，这里先用这些参数跑通流程。

运行训练命令：

```
uv run --python 3.10 --with-requirements requirements.txt train.py
```

每个 epoch 训练结束后，都会在 25 条验证数据上计算 loss。

这次 `trainer.train()` 耗时约 126 秒，包含每轮验证和 checkpoint 保存；训练进程的峰值内存 footprint 约 7.6 GB（macOS 统计口径，GB 按十进制计算）。四轮验证 loss 如下：

```
epoch 1  eval_loss: 0.1052
epoch 2  eval_loss: 0.0524
epoch 3  eval_loss: 0.0354
epoch 4  eval_loss: 0.0334
```

可以看到 loss 持续下降，说明训练是有效的，模型已经越来越接近标准答案了。

训练结果保存在 `outputs/lora-adapter/`，目录里最关键的是：

```
adapter_config.json
adapter_model.safetensors
```

`adapter_model.safetensors` 只有约 4.6MB，保存的是各层训练得到的 LoRA A、B 矩阵；`adapter_config.json` 保存 LoRA 的配置。推理时，还需要同时加载约 1.5GB 的 Qwen3 BF16 基础模型。

### 加载 Adapter 并评测

评测脚本会重新加载 Qwen3 0.6B，再通过  挂载 `outputs/lora-adapter/`：

```
# 先加载保持不变的基础模型
model = load_base_model(
    model_id,
    device,
    local_files_only=local_files_only,
)

# 再挂载训练后保存的 Adapter
if adapter_path:
    model = PeftModel.from_pretrained(model, adapter_path)

# 切换到推理模式
model.to(device)
model.eval()
```

公共评测流程仍然不变，传入 `lora` 后，脚本继续使用测评用的 Prompt，同时把 `adapter_path` 指向训练好的 Adapter：

```
uv run --python 3.10 --with-requirements requirements.txt evaluate.py lora
```

这次有 41 / 50 条工单完全匹配，完全匹配率为 82%。和 Prompt + Few-shot 相比，每次请求的平均输入从 400.3 个 token 回到 285.3 个，因为推理时只发送精简 Prompt 和当前工单。

## 用自己的工单测试模型

Adapter 通过测试后，可以用  分类一条新工单。

它先加载基础模型和 Adapter，再调用 ：

```
model = load_inference_model(
    args.model,
    device,
    # 传入 LoRA 训练得到的 Adapter
    adapter_path=args.adapter,
    local_files_only=args.local_files_only,
)

# 分类当前命令行传入的工单
print(generate_route(model, tokenizer, args.ticket, device))
```

运行时把要分类的工单作为命令行参数传进去：

```
uv run --python 3.10 --with-requirements requirements.txt generate.py \
  "能不能在文章里增加划词翻译功能？"
```

本机实测输出：

```
{"route":"feature","priority":"low"}
```

`generate.py` 默认加载 `outputs/lora-adapter/`，所以这条命令验证的是微调后的模型。你也可以换成其他内容的工单，观察模型的判断是否准确。

如果想继续提高准确率，可以根据验证集中的错误或新的线上失败案例补充同类训练数据，再重新训练。训练数据和参数调整完成后，再用没有参与调参的测试集评测最终效果。

## 总结

这次我们用同一份 50 条工单的测试集，对比了 Prompt、Prompt + Few-shot 和 LoRA 三个阶段。完全匹配率从 50% 提高到 56%，再提高到 82%。

LoRA 用 100 条训练数据更新 0.192% 的参数，保存出约 4.6MB 的 Adapter。推理时不必携带 5 个示例，每次请求的平均输入从 400.3 个 token 回到 285.3 个。

至此，[看懂 Hugging Face 和模型文件](https://labuladong.online/zh/ai-coding/basics/hugging-face-model-files/)、[动手跑通 LLM 推理的全流程](https://labuladong.online/zh/ai-coding/llm/inference-process/) 和本文就连成了从模型文件、推理到 LoRA 微调的完整实践路径。
