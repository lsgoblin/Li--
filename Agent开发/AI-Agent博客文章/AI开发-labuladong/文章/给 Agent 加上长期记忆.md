> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/memory/](https://labuladong.online/zh/ai-coding/coding-agent/memory/)

# 给 Agent 加上长期记忆

[让 Agent 跟踪多步任务](https://labuladong.online/zh/ai-coding/coding-agent/task-management/) 之后，我们手写的 my-claude-code 已经会拆任务、会提问、能恢复会话，但它还有个明显的短板：没有记性。

你上周告诉它「这个项目的 commit message 要加 feat/fix 这类前缀」，这周开个新会话，它交出来的提交信息又是光秃秃的一句话。由于上下文不共享，在不同的会话中，你教过它的偏好、约定、踩过的坑，全部清零。

解法前面两篇原理文章已经拆透了，而且正好是两条路线：[Claude Code 自动记忆系统](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/) 走文件式，每条记忆是一个人能直接读的 markdown 文件；[mem0 记忆库的实现思路](https://labuladong.online/zh/ai-coding/basics/mem0-memory/) 走向量式，把对话提炼成事实存进向量库，靠语义检索召回。

这一篇动手给 my-claude-code 加记忆，选的是文件式方案。

## 为什么不用 mem0

[mem0 记忆库](https://labuladong.online/zh/ai-coding/basics/mem0-memory/) 是现成的记忆组件，装上就能用，看起来是更省事的选择。但对 Coding Agent场景，文件式几乎全面胜出。

原因主要有几点：

**零依赖**。文件式的全部家当就是 markdown 文件加文件系统。mem0 要跑通上一篇那套本地方案，得拖进来 torch、chromadb 好几个 GB 的依赖，首次运行还要下载 1.1GB 的 embedding 模型。给一个本地命令行工具加记忆，犯不上背这么重的包袱。

**小量级用不上向量检索**。个人 Coding Agent 的记忆是「项目约定、操作偏好」这类内容，最多也就几十条。

向量检索解决的是记忆库大到没法整个塞给模型的问题：几千上万条零散事实，只能先用 embedding 相似度粗筛出候选。而几十条记忆，把清单整个交给 LLM 让它挑就行了，LLM 是逐条读懂内容再挑，语义判断比向量空间里的相似度匹配更靠谱。

**矛盾处理天然简单**。mem0 的写入策略是 additive 只增不改。比如你先说「爱吃辣」，后来改口「不能吃辣」，两条互相矛盾的记忆会一直并存在库里，模型召回时拿不准该信哪条。

想消解矛盾，官方的回答是应用层自己负责（相关 [issue](https://github.com/mem0ai/mem0/issues/4896) 被标记为 not planned），得自己再写一套「LLM 审阅记忆库，判断该删谁改谁」的整理逻辑。

mem0 这样做，主要是为了让记忆的变动可追溯。但对于 Coding Agent 来说，对记忆的可追溯性的要求并不高，只要记忆能够及时更新、无歧义，准确反映最新的情况就可以了。

所以文件就是个很好的选择，只要用户改口，就能直接改写那个 md 文件，旧内容当场被覆盖，矛盾根本没有并存的机会。

**人类可读可改**。记忆出了问题，用户顺手就能改，而向量库里的东西，你只能借助检索接口窥探，不如纯文本那么简洁直观。

当然 mem0 不是白设计的。多用户隔离、海量零散事实的语义召回，这些产品化场景它仍然是正解，最后的总结里我们会做个完整对比。但给本地 Coding Agent 加记忆，文件式是更合适的选择。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

<div class="my-6" data-playground-id="memory" data-project-container="true" data-project-slug="coding-agent-memory"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="my-claude-code 长期记忆完整项目">my-claude-code 长期记忆完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="memory/recall.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="recall.py">recall.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ3v ͼ16 ͼ3r ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 1590px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 14px;">2</div><div class="cm-gutterElement" style="height: 14px;">3</div><div class="cm-gutterElement" style="height: 14px;">4</div><div class="cm-gutterElement" style="height: 14px;">5</div><div class="cm-gutterElement" style="height: 14px;">6</div><div class="cm-gutterElement" style="height: 14px;">7</div><div class="cm-gutterElement" style="height: 14px;">8</div><div class="cm-gutterElement" style="height: 14px;">9</div><div class="cm-gutterElement" style="height: 14px;">10</div><div class="cm-gutterElement" style="height: 14px;">11</div><div class="cm-gutterElement" style="height: 14px;">12</div><div class="cm-gutterElement" style="height: 14px;">13</div><div class="cm-gutterElement" style="height: 14px;">14</div><div class="cm-gutterElement" style="height: 14px;">15</div><div class="cm-gutterElement" style="height: 14px;">16</div><div class="cm-gutterElement" style="height: 14px;">17</div><div class="cm-gutterElement" style="height: 14px;">18</div><div class="cm-gutterElement" style="height: 14px;">19</div><div class="cm-gutterElement" style="height: 14px;">20</div><div class="cm-gutterElement" style="height: 14px;">21</div><div class="cm-gutterElement" style="height: 14px;">22</div><div class="cm-gutterElement" style="height: 14px;">23</div><div class="cm-gutterElement" style="height: 14px;">24</div><div class="cm-gutterElement" style="height: 14px;">25</div><div class="cm-gutterElement" style="height: 14px;">26</div><div class="cm-gutterElement" style="height: 14px;">27</div><div class="cm-gutterElement" style="height: 14px;">28</div><div class="cm-gutterElement" style="height: 14px;">29</div><div class="cm-gutterElement" style="height: 14px;">30</div><div class="cm-gutterElement" style="height: 14px;">31</div><div class="cm-gutterElement" style="height: 14px;">32</div><div class="cm-gutterElement" style="height: 14px;">33</div><div class="cm-gutterElement" style="height: 14px;">34</div><div class="cm-gutterElement" style="height: 14px;">35</div><div class="cm-gutterElement" style="height: 14px;">36</div><div class="cm-gutterElement" style="height: 14px;">37</div><div class="cm-gutterElement" style="height: 14px;">38</div><div class="cm-gutterElement" style="height: 14px;">39</div><div class="cm-gutterElement" style="height: 14px;">40</div><div class="cm-gutterElement" style="height: 14px;">41</div><div class="cm-gutterElement" style="height: 14px;">42</div><div class="cm-gutterElement" style="height: 14px;">43</div><div class="cm-gutterElement" style="height: 14px;">44</div><div class="cm-gutterElement" style="height: 14px;">45</div><div class="cm-gutterElement" style="height: 14px;">46</div><div class="cm-gutterElement" style="height: 14px;">47</div><div class="cm-gutterElement" style="height: 14px;">48</div><div class="cm-gutterElement" style="height: 14px;">49</div><div class="cm-gutterElement" style="height: 14px;">50</div><div class="cm-gutterElement" style="height: 14px;">51</div><div class="cm-gutterElement" style="height: 14px;">52</div><div class="cm-gutterElement" style="height: 14px;">53</div><div class="cm-gutterElement" style="height: 14px;">54</div><div class="cm-gutterElement" style="height: 14px;">55</div><div class="cm-gutterElement" style="height: 14px;">56</div><div class="cm-gutterElement" style="height: 14px;">57</div><div class="cm-gutterElement" style="height: 14px;">58</div><div class="cm-gutterElement" style="height: 14px;">59</div><div class="cm-gutterElement" style="height: 14px;">60</div><div class="cm-gutterElement" style="height: 14px;">61</div><div class="cm-gutterElement" style="height: 14px;">62</div><div class="cm-gutterElement" style="height: 14px;">63</div><div class="cm-gutterElement" style="height: 14px;">64</div><div class="cm-gutterElement" style="height: 14px;">65</div><div class="cm-gutterElement" style="height: 14px;">66</div><div class="cm-gutterElement" style="height: 14px;">67</div><div class="cm-gutterElement" style="height: 14px;">68</div><div class="cm-gutterElement" style="height: 14px;">69</div><div class="cm-gutterElement" style="height: 14px;">70</div><div class="cm-gutterElement" style="height: 14px;">71</div><div class="cm-gutterElement" style="height: 14px;">72</div><div class="cm-gutterElement" style="height: 14px;">73</div><div class="cm-gutterElement" style="height: 14px;">74</div><div class="cm-gutterElement" style="height: 14px;">75</div><div class="cm-gutterElement" style="height: 14px;">76</div><div class="cm-gutterElement" style="height: 14px;">77</div><div class="cm-gutterElement" style="height: 14px;">78</div><div class="cm-gutterElement" style="height: 14px;">79</div><div class="cm-gutterElement" style="height: 14px;">80</div><div class="cm-gutterElement" style="height: 14px;">81</div><div class="cm-gutterElement" style="height: 14px;">82</div><div class="cm-gutterElement" style="height: 14px;">83</div><div class="cm-gutterElement" style="height: 14px;">84</div><div class="cm-gutterElement" style="height: 14px;">85</div><div class="cm-gutterElement" style="height: 14px;">86</div><div class="cm-gutterElement" style="height: 14px;">87</div><div class="cm-gutterElement" style="height: 14px;">88</div><div class="cm-gutterElement" style="height: 14px;">89</div><div class="cm-gutterElement" style="height: 14px;">90</div><div class="cm-gutterElement" style="height: 14px;">91</div><div class="cm-gutterElement" style="height: 14px;">92</div><div class="cm-gutterElement" style="height: 14px;">93</div><div class="cm-gutterElement" style="height: 14px;">94</div><div class="cm-gutterElement" style="height: 14px;">95</div><div class="cm-gutterElement" style="height: 14px;">96</div><div class="cm-gutterElement" style="height: 14px;">97</div><div class="cm-gutterElement" style="height: 14px;">98</div><div class="cm-gutterElement" style="height: 14px;">99</div><div class="cm-gutterElement" style="height: 14px;">100</div><div class="cm-gutterElement" style="height: 14px;">101</div><div class="cm-gutterElement" style="height: 14px;">102</div><div class="cm-gutterElement" style="height: 14px;">103</div><div class="cm-gutterElement" style="height: 14px;">104</div><div class="cm-gutterElement" style="height: 14px;">105</div><div class="cm-gutterElement" style="height: 14px;">106</div><div class="cm-gutterElement" style="height: 14px;">107</div><div class="cm-gutterElement" style="height: 14px;">108</div><div class="cm-gutterElement" style="height: 14px;">109</div><div class="cm-gutterElement" style="height: 14px;">110</div><div class="cm-gutterElement" style="height: 14px;">111</div><div class="cm-gutterElement" style="height: 14px;">112</div><div class="cm-gutterElement" style="height: 14px;">113</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 364px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 126px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 98px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 112px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">记忆召回：用户消息进入 Agent 循环之前，先单独发一次 LLM 请求从记忆清单里挑出相关记忆，包成 system-reminder 消息塞进对话历史。</span></div><div class="cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">json</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">os</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">openai</span> <span class="ͼ18">import</span> <span class="ͼ19">AsyncOpenAI</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_ai</span><span class="ͼ1e">.</span><span class="ͼ19">messages</span> <span class="ͼ18">import</span> <span class="ͼ19">ModelRequest</span><span class="ͼ1e">,</span> <span class="ͼ19">UserPromptPart</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">session</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">ui</span><span class="ͼ1e">.</span><span class="ͼ19">render</span> <span class="ͼ18">import</span> <span class="ͼ19">print_step</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ1e">.</span> <span class="ͼ18">import</span> <span class="ͼ19">store</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 和 classifier 一样是主对话之外单独发起的请求，不经过 agent 框架</span></div><div class="cm-line"><span class="ͼ19">_client</span> <span class="ͼ1e">=</span> <span class="ͼ1c">AsyncOpenAI</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">api_key</span><span class="ͼ1e">=</span><span class="ͼ19">os</span><span class="ͼ1e">.</span><span class="ͼ19">environ</span><span class="ͼ1e">.</span><span class="ͼ1c">get</span><span class="ͼ1e">(</span><span class="ͼ1g">"API_KEY"</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">base_url</span><span class="ͼ1e">=</span><span class="ͼ1g">"https://api.deepseek.com"</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">RECALL_MODEL</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"deepseek-flash"</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 每轮最多召回几条记忆</span></div><div class="cm-line"><span class="ͼ19">MAX_RECALL</span> <span class="ͼ1e">=</span> <span class="ͼ1d">5</span></div><div class="cm-line"><span class="ͼ1l"># 输入太短（如「继续」「好的」）多半是承接上文，不值得为它发一次召回请求</span></div><div class="cm-line"><span class="ͼ19">MIN_INPUT_CHARS</span> <span class="ͼ1e">=</span> <span class="ͼ1d">4</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">SYSTEM_PROMPT</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"""你在为一个 coding agent 挑选记忆，帮它处理用户的最新输入。用户消息会给你这条输入，和一份可用记忆的清单（每行一个记忆文件，带类型、日期和描述）。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">返回对处理这条输入明确有用的记忆文件名列表（最多 5 个）。只选那些凭文件名和描述就能确定有帮助的记忆。</span></div><div class="cm-line"><span class="ͼ1g">- 拿不准某条记忆有没有用，就不要把它放进列表。要挑剔。</span></div><div class="cm-line"><span class="ͼ1g">- 清单里没有明确有用的记忆，返回空列表就好。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">只输出 JSON：{"selected_memories": ["文件名", ...]}</span></div><div class="cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">async</span> <span class="ͼ17">def</span> <span class="ͼ1c">_select</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span> <span class="ͼ19">headers</span>: <span class="ͼ19">list</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">list</span><span class="ͼ1e">[</span><span class="ͼ19">str</span><span class="ͼ1e">]</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    单独请求一次 LLM，挑出相关的文件名。fail-open 原则：召回只是锦上添花，出错就当这轮没有相关记忆。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">manifest</span> <span class="ͼ1e">=</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">format_manifest</span><span class="ͼ1e">(</span><span class="ͼ19">headers</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">try</span>:</div><div class="cm-line"> <span class="ͼ19">response</span> <span class="ͼ1e">=</span> <span class="ͼ18">await</span> <span class="ͼ19">_client</span><span class="ͼ1e">.</span><span class="ͼ19">chat</span><span class="ͼ1e">.</span><span class="ͼ19">completions</span><span class="ͼ1e">.</span><span class="ͼ1c">create</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">model</span><span class="ͼ1e">=</span><span class="ͼ19">RECALL_MODEL</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">messages</span><span class="ͼ1e">=</span><span class="ͼ1e">[</span></div><div class="cm-line"> <span class="ͼ1e">{</span><span class="ͼ1g">"role"</span>: <span class="ͼ1g">"system"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"content"</span>: <span class="ͼ19">SYSTEM_PROMPT</span><span class="ͼ1e">}</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">{</span><span class="ͼ1g">"role"</span>: <span class="ͼ1g">"user"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"content"</span>: <span class="ͼ1g">f"最新输入：</span><span class="ͼ1e">{</span><span class="ͼ19">user_input</span><span class="ͼ1e">}</span><span class="ͼ1e">\n</span><span class="ͼ1e">\n</span><span class="ͼ1g">记忆清单：</span><span class="ͼ1e">\n</span><span class="ͼ1e">{</span><span class="ͼ19">manifest</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">}</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">]</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">temperature</span><span class="ͼ1e">=</span><span class="ͼ1d">0</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">response_format</span><span class="ͼ1e">=</span><span class="ͼ1e">{</span><span class="ͼ1g">"type"</span>: <span class="ͼ1g">"json_object"</span><span class="ͼ1e">}</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">selected</span> <span class="ͼ1e">=</span> <span class="ͼ19">json</span><span class="ͼ1e">.</span><span class="ͼ1c">loads</span><span class="ͼ1e">(</span><span class="ͼ19">response</span><span class="ͼ1e">.</span><span class="ͼ19">choices</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ19">message</span><span class="ͼ1e">.</span><span class="ͼ19">content</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">get</span><span class="ͼ1e">(</span><span class="ͼ1g">"selected_memories"</span><span class="ͼ1e">)</span> <span class="ͼ17">or</span> <span class="ͼ1e">[</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">except</span> <span class="ͼ19">Exception</span>:</div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1e">[</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ1l"># 模型可能编造文件名，过滤成清单里真实存在的</span></div><div class="cm-line"> <span class="ͼ19">valid</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span><span class="ͼ19">h</span><span class="ͼ1e">.</span><span class="ͼ19">filename</span> <span class="ͼ18">for</span> <span class="ͼ19">h</span> <span class="ͼ17">in</span> <span class="ͼ19">headers</span><span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1e">[</span><span class="ͼ19">name</span> <span class="ͼ18">for</span> <span class="ͼ19">name</span> <span class="ͼ17">in</span> <span class="ͼ19">selected</span> <span class="ͼ18">if</span> <span class="ͼ1c">isinstance</span><span class="ͼ1e">(</span><span class="ͼ19">name</span><span class="ͼ1e">,</span> <span class="ͼ19">str</span><span class="ͼ1e">)</span> <span class="ͼ17">and</span> <span class="ͼ19">name</span> <span class="ͼ17">in</span> <span class="ͼ19">valid</span><span class="ͼ1e">]</span><span class="ͼ1e">[</span>:<span class="ͼ19">MAX_RECALL</span><span class="ͼ1e">]</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">_build_reminder</span><span class="ͼ1e">(</span><span class="ͼ19">header</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">str</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    把一个记忆文件包成 system-reminder 正文：相对保存时间（超过一天换成新鲜度警告）+ 文件路径 + 内容。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">content</span> <span class="ͼ1e">=</span> <span class="ͼ19">header</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">.</span><span class="ͼ1c">read_text</span><span class="ͼ1e">(</span><span class="ͼ19">encoding</span><span class="ͼ1e">=</span><span class="ͼ1g">"utf-8"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">content</span> <span class="ͼ1e">=</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">truncate_content</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">content</span><span class="ͼ1e">,</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ19">MAX_MEMORY_LINES</span><span class="ͼ1e">,</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ19">MAX_MEMORY_BYTES</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">f"这条记忆被截断了，用 read_file 查看完整文件：</span><span class="ͼ1e">{</span><span class="ͼ19">header</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">days</span> <span class="ͼ1e">=</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">age_days</span><span class="ͼ1e">(</span><span class="ͼ19">header</span><span class="ͼ1e">.</span><span class="ͼ19">mtime</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">days</span> <span class="ͼ1e">&lt;=</span> <span class="ͼ1d">1</span>:</div><div class="cm-line"> <span class="ͼ19">head</span> <span class="ͼ1e">=</span> <span class="ͼ1g">f"记忆（保存于</span><span class="ͼ1e">{</span><span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">age_text</span><span class="ͼ1e">(</span><span class="ͼ19">days</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">）：</span><span class="ͼ1e">{</span><span class="ͼ19">header</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">}</span><span class="ͼ1g">："</span></div><div class="cm-line"> <span class="ͼ18">else</span>:</div><div class="cm-line"> <span class="ͼ1l"># 旧记忆的开头换成新鲜度警告，提醒模型先验证再使用</span></div><div class="cm-line"> <span class="ͼ19">head</span> <span class="ͼ1e">=</span> <span class="ͼ1g">f"</span><span class="ͼ1e">{</span><span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">staleness_text</span><span class="ͼ1e">(</span><span class="ͼ19">days</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1e">\n</span><span class="ͼ1e">\n</span><span class="ͼ1g">记忆：</span><span class="ͼ1e">{</span><span class="ͼ19">header</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">}</span><span class="ͼ1g">："</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1g">f"&lt;system-reminder&gt;</span><span class="ͼ1e">\n</span><span class="ͼ1e">{</span><span class="ͼ19">head</span><span class="ͼ1e">}</span><span class="ͼ1e">\n</span><span class="ͼ1e">\n</span><span class="ͼ1e">{</span><span class="ͼ19">content</span><span class="ͼ1e">}</span><span class="ͼ1e">\n</span><span class="ͼ1g">&lt;/system-reminder&gt;"</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">async</span> <span class="ͼ17">def</span> <span class="ͼ1c">inject_memories</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span> <span class="ͼ19">state</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    每条用户消息触发的召回入口：挑出记忆、包成消息塞进历史并持久化；本会话注入过的记忆不再重复注入。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span><span class="ͼ1e">.</span><span class="ͼ1c">strip</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span> <span class="ͼ1e">&lt;</span> <span class="ͼ19">MIN_INPUT_CHARS</span>:</div><div class="cm-line"> <span class="ͼ18">return</span></div><div class="cm-line"> <span class="ͼ19">headers</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span></div><div class="cm-line"> <span class="ͼ19">h</span> <span class="ͼ18">for</span> <span class="ͼ19">h</span> <span class="ͼ17">in</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">scan_memory_files</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">h</span><span class="ͼ1e">.</span><span class="ͼ19">filename</span> <span class="ͼ17">not</span> <span class="ͼ17">in</span> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">surfaced_memories</span></div><div class="cm-line"> <span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">headers</span>:</div><div class="cm-line"> <span class="ͼ18">return</span></div><div class="cm-line"> <span class="ͼ19">selected</span> <span class="ͼ1e">=</span> <span class="ͼ18">await</span> <span class="ͼ1c">_select</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span><span class="ͼ1e">,</span> <span class="ͼ19">headers</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">selected</span>:</div><div class="cm-line"> <span class="ͼ18">return</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ19">by_name</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span><span class="ͼ19">h</span><span class="ͼ1e">.</span><span class="ͼ19">filename</span>: <span class="ͼ19">h</span> <span class="ͼ18">for</span> <span class="ͼ19">h</span> <span class="ͼ17">in</span> <span class="ͼ19">headers</span><span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ19">injected</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">filename</span> <span class="ͼ17">in</span> <span class="ͼ19">selected</span>:</div><div class="cm-line"> <span class="ͼ19">header</span> <span class="ͼ1e">=</span> <span class="ͼ19">by_name</span><span class="ͼ1e">[</span><span class="ͼ19">filename</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">try</span>:</div><div class="cm-line"> <span class="ͼ19">text</span> <span class="ͼ1e">=</span> <span class="ͼ1c">_build_reminder</span><span class="ͼ1e">(</span><span class="ͼ19">header</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">except</span> <span class="ͼ19">OSError</span>:</div><div class="cm-line"> <span class="ͼ18">continue</span></div><div class="cm-line"> <span class="ͼ19">injected</span><span class="ͼ1e">.</span><span class="ͼ1c">append</span><span class="ͼ1e">(</span><span class="ͼ1c">ModelRequest</span><span class="ͼ1e">(</span><span class="ͼ19">parts</span><span class="ͼ1e">=</span><span class="ͼ1e">[</span><span class="ͼ1c">UserPromptPart</span><span class="ͼ1e">(</span><span class="ͼ19">content</span><span class="ͼ1e">=</span><span class="ͼ19">text</span><span class="ͼ1e">)</span><span class="ͼ1e">]</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">surfaced_memories</span><span class="ͼ1e">.</span><span class="ͼ1c">add</span><span class="ͼ1e">(</span><span class="ͼ19">filename</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1l"># 终端回显召回了哪条记忆，让用户看到召回确实发生了</span></div><div class="cm-line"> <span class="ͼ1c">print_step</span><span class="ͼ1e">(</span><span class="ͼ1g">"[dim]◇ memory[/]"</span><span class="ͼ1e">,</span> <span class="ͼ1g">f"[dim]召回记忆：</span><span class="ͼ1e">{</span><span class="ͼ19">filename</span><span class="ͼ1e">}</span><span class="ͼ1g">（</span><span class="ͼ1e">{</span><span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">age_text</span><span class="ͼ1e">(</span><span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">age_days</span><span class="ͼ1e">(</span><span class="ͼ19">header</span><span class="ͼ1e">.</span><span class="ͼ19">mtime</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">）[/]"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">injected</span>:</div><div class="cm-line"> <span class="ͼ18">return</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 和 @ 引用一样塞进历史并持久化，/resume 恢复会话时召回过的记忆也能一起还原</span></div><div class="cm-line"> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">history</span> <span class="ͼ1e">+=</span> <span class="ͼ19">injected</span></div><div class="cm-line"> <span class="ͼ19">session</span><span class="ͼ1e">.</span><span class="ͼ1c">append_messages</span><span class="ͼ1e">(</span><span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">session_id</span><span class="ͼ1e">,</span> <span class="ͼ19">injected</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动：

```
export API_KEY="你的 DeepSeek API Key"
python main.py
```

先看效果。开一个会话，教它一条约定：

留意它写了两个文件：先把这条约定写成一个独立的记忆文件，再往一个叫 MEMORY.md 的索引里加了一行。

现在退出程序重新启动，开一个全新的会话，让它提交代码：

输入刚提交、Agent 循环还没启动，输入框上方先闪过一行灰色的「召回记忆」。

这个新会话的对话历史里没人提过 Conventional Commits，但那条旧会话存下的记忆被自动捞了回来，模型规规矩矩地给 commit message 加上了 `docs:` 前缀。

这次新增和修改了这些代码：

```
coding-agent-memory/
├── memory/                # ← 新增：长期记忆子包
│   ├── store.py           # ← 存储层：目录、frontmatter、索引、新鲜度
│   ├── instructions.py    # ← 记忆系统的 system prompt 指令
│   ├── recall.py          # ← 按需召回相关记忆
│   └── background.py      # ← 后台提炼 + 定期合并
├── agent/
│   ├── core.py            # ← 改动：拼接记忆指令、每轮注入 MEMORY.md 索引
│   └── deps.py
├── permissions.py         # ← 改动：记忆目录内的写入静默放行
├── main.py                # ← 改动：启动建目录、召回注入、后台调度
├── session.py             # ← 改动：会话摘要跳过注入的记忆消息
└── ui/
    └── commands.py        # ← 改动：新增 /memory 和 /dream 命令
```

下面顺着一条记忆的生命周期展开：它长什么样、模型怎么学会记、怎么被读出来、后台怎么自动积累、定期怎么整理。

## 一条记忆就是一个文件

记忆存在哪？就在每个项目的会话目录旁边：

```
~/.my-claude-code/projects/<项目路径>/memory/
├── MEMORY.md               # 索引，每条记忆占一行
├── commit_convention.md    # 一条记忆一个文件
└── ...
```

它和 [持久化聊天记录](https://labuladong.online/zh/ai-coding/coding-agent/resume/) 的会话文件放在同一个项目目录下，天然按项目隔离，A 项目的约定不会串到 B 项目。

打开刚才演示里生成的那个记忆文件，全文如下：

```
---
name: Git commit 信息规范
description: commit message 必须用 Conventional Commits 格式（feat/fix 等类型前缀），因 CI 靠前缀自动生成 changelog
type: feedback
---

commit message 必须用 Conventional Commits 格式，加 `feat`/`fix` 等类型前缀。

**Why:** CI 自动靠前缀生成 changelog，没有正确前缀会破坏 changelog 生成流程。

**How to apply:** 在任何 git commit 时使用 Conventional Commits 格式提交信息。常用前缀：`feat:`（新功能）、`fix:`（修复 bug）、`refactor:`（重构）、`docs:`（文档）、`test:`（测试）、`chore:`（杂项）。scope 可选，如 `feat(api):`。
```

头部的 frontmatter 是三个元信息字段。`name` 是标题；`description` 一句话概括内容，后面的召回环节全凭这一行判断相关性，所以要写得具体；`type` 把记忆分成四类：

- **user**：用户是谁，包括身份、职责、偏好、知识背景
- **feedback**：用户对工作方式的纠正，或者对某个非显然做法的认可
- **project**：项目正在做什么、为什么做、什么时间点
- **reference**：外部资源的位置和用途，比如 bug 在哪个系统跟踪

正文里的 **Why:** 和 **How to apply:** 两行是给 feedback 和 project 类型定的结构。光记「commit 要加类型前缀」是条死规则，把用户给出的原因（CI 靠前缀生成 changelog）也记下来，遇到边界情况模型才能自行判断，而不是死板照搬。

MEMORY.md 是所有记忆文件的索引，每条记忆一行，格式是「标题链接 + 一句话描述」：

```
- [Git commit 信息规范](commit_convention.md) — commit message 必须用 Conventional Commits 格式，CI 靠前缀自动生成 changelog
```

它自己没有 frontmatter，也绝不存放记忆正文，就是一张目录表。

这张表每轮对话都会整体注入模型的上下文，所以设了 200 行 / 25KB 的截断上限，超出的部分砍掉并附一条警告，提醒模型把细节挪回记忆文件。

存储层的实现都在 ：扫目录、解析 frontmatter（只读文件头 30 行，不碰正文）、按修改时间排序，都是常规的文件操作，不贴代码了。平时想看当前项目攒了哪些记忆，输入 `/memory` 命令就能列出全部文件和索引。

## 教会模型使用记忆

按照一般的思路，可能要给 Agent 添加一套专门用来读写记忆的工具，但实际上不用那么麻烦，不需要 `save_memory` 这种 `search_memory` 工具。

因为记忆就是文件，而 agent 早就有一套操作文件的工具，所以直接复用就行了：读记忆用 `read_file`，写记忆用 `write_file`，改记忆用 `edit_file`。我们要做的只是在 system prompt 里教会模型存储读写记忆的规则。

记忆相关的全部指令写在  里，拼接到主 agent instructions 的末尾。

指令开头先交代记忆系统的用法，其中的 `~/.my-claude-code/projects/<项目路径>/memory/` 就是 Agent 存储记忆的目录，在 Prompt 中是实际路径，方便 Agent 直接使用：

```
# 长期记忆

你有一套持久化的文件式记忆系统，目录：~/.my-claude-code/projects/<项目路径>/memory/。

目录已经建好，直接用 write_file 读写其中的文件即可，不要 mkdir 也不要检查目录是否存在。

索引文件的完整路径是：~/.my-claude-code/projects/<项目路径>/memory/MEMORY.md，
读写索引一律照抄这个路径，不要自己拼。

你要随时间积累这套记忆，让未来的会话能完整了解：用户是谁、希望怎么和你协作、哪些行为该避免或坚持，以及用户交给你的工作背后的上下文。

用户明确要求记住某件事时，立即按最合适的类型保存；要求忘掉某件事时，找到对应记忆删除。
```

「目录已经建好」对应 `main.py` 启动时的一行 `store.ensure_memory_dir()`，省得模型每次写文件前都先探一遍路；索引的完整路径也直接注入到指令，防止模型自己拼路径时拼错。

接着是四种记忆类型的详细说明，用 XML 标签组织，每种类型都带触发条件和用法说明。拿 feedback 类型举例（节选）：

```
<type>
<name>feedback</name>
<description>用户对你工作方式的纠正，或对某个非显然做法的认可</description>
<when_to_save>用户纠正你的做法（「不对」「别这么做」），或确认某个不寻常的做法可行
（「对，就这样」「保持这个做法」）时。纠正容易察觉，认可往往更安静，要主动留意。
记下用户给出的原因</when_to_save>
<how_to_use>相同场景下遵循这条反馈，结合原因判断边界情况</how_to_use>
</type>
```

比「怎么记」更重要的是「什么不该记」，指令里专门列了一份排除清单：

```
## 这些内容不要记

- 代码风格、约定、架构、文件路径、项目结构——读当前项目就能得到
- git 历史、最近的改动、谁改了什么——git log / git blame 才是权威
- 调试结论和修复方法——修复在代码里，上下文在 commit message 里
- AGENTS.md 里已有的内容
- 临时任务细节：进行中的工作、临时状态、当前对话的上下文
```

这五条背后是同一个判断标准：**能从当前环境重新推导出来的信息，不需要占一条记忆。只有那些存在于对话里、错过就没了的信息才应该作为记忆存储**。

保存记忆的动作被分成两步：第一步把记忆写成独立的 markdown 文件，第二步在 MEMORY.md 里加一行指向它。开头演示里模型的两次 `write_file` 就是照着这两步走的。

指令的最后一段解决「记忆会说谎」的问题。记忆里提到某个函数、文件或配置项，只是在声称「写记忆的时候它存在」，它可能已经改名、删除，或者根本没合入。

所以指令明确要求模型引用记忆前先验证：提到文件路径就确认文件还在，提到函数就先搜一下，「记忆说 X 存在」不等于「X 现在还存在」。

最后，写记忆走的是 `write_file`，要经过 [工具调用的权限检查](https://labuladong.online/zh/ai-coding/coding-agent/permission/)，默认模式下是要弹审批的。

总不能每记一条偏好都让用户按一次回车，所以权限判定里加一条快速通道：

```
# 写记忆目录自动放行：那是 agent 自己的数据目录
if tool_name in EDIT_TOOLS and store.is_memory_path(str(args.get("path", ""))):
    return "allow"
```

`is_memory_path` 会把路径 resolve 之后再判断是否落在记忆目录内，可以防止类似 `../` 的相对路径穿越到用户目录中。

## 索引常驻，正文按需召回

写进去的记忆怎么读出来？一个朴素的想法是把所有记忆全量塞进 system prompt。记忆少时没问题，攒到几十条之后，每轮都带着几万字的「回忆录」，其中绝大部分和当前话题无关，纯烧 token。

另一个极端是全靠模型自己 `read_file` 去翻。但模型不知道记忆目录里有什么，多数时候根本不会想起来翻。

所以读取记忆拆成两种情况，分别是粗粒度的 `MEMORY.md` 索引注入和细粒度的 system reminder 注入。

粗粒度的 `MEMORY.md` 索引每轮注入，模型随时知道「我手头有哪些主题的记忆」。

具体实现是基于 [更灵活的上下文注入机制](https://labuladong.online/zh/ai-coding/coding-agent/context-injection/) 里介绍过的动态 instructions，和 `AGENTS.md` 的注入走同一条路：

```
@agent.instructions
def project_context() -> str:
    # ...环境信息、AGENTS.md 注入不变...

    # 注入记忆索引：MEMORY.md 每轮全量注入，模型随时知道自己手头有哪些主题的记忆
    index = store.read_index()
    if index:
        parts.append(f"以下是你的记忆索引 MEMORY.md（位于 {store.index_path()}，跨会话保留），需要某条记忆的完整内容就用 read_file 读记忆目录下的对应文件：")
        parts.append(index)

    return "\n".join(parts)
```

动态 instructions 每轮请求都重新求值，这轮对话刚写的记忆，下一轮对话就能生效。

细粒度的 system reminder 注入负责把相关记忆的正文直接推送到模型的上下文里。

每条用户问题进 Agent 循环之前，，把记忆清单交给模型，让它挑出和这条输入相关的记忆（demo 里图省事直接复用了主模型，生产上可以换更便宜的小模型）：

```
你在为一个 coding agent 挑选记忆，帮它处理用户的最新输入。用户消息会给你这条输入，
和一份可用记忆的清单（每行一个记忆文件，带类型、日期和描述）。

返回对处理这条输入明确有用的记忆文件名列表（最多 5 个）。
只选那些凭文件名和描述就能确定有帮助的记忆。
- 拿不准某条记忆有没有用，就不要把它放进列表。要挑剔。
- 清单里没有明确有用的记忆，返回空列表就好。

只输出 JSON：{"selected_memories": ["文件名", ...]}
```

这种「主对话之外单独发一次请求」的做法，和 [auto 模式自动进行权限审批](https://labuladong.online/zh/ai-coding/coding-agent/auto-mode/) 里的 classifier 一模一样：独立的客户端、不经过 Agent 框架、temperature 设 0、JSON 输出模式。它只凭清单里的元信息做判断，不读正文，一次调用又快又便宜。

有意思的是，两者对「出错」的态度正好相反。classifier 是安全闸门，出错必须 fail-closed，宁可误拦不能误放；召回是锦上添花，出错就 fail-open，当作这轮没有相关记忆，主流程照常跑：

```
except Exception:
    # 召回失败不影响主流程，当作没有相关记忆
    return []
```

挑中的记忆包成 `<system-reminder>` 消息塞进对话历史，注入手法和 [用 @ 引用文件](https://labuladong.online/zh/ai-coding/coding-agent/file-mention/) 相同：既塞进 history，也持久化到会话文件，`/resume` 恢复会话时召回过的记忆能一起还原。注入的消息长这样：

```
<system-reminder>
记忆（保存于今天）：~/.my-claude-code/projects/xxx/memory/commit_convention.md：

---
name: Git commit 信息规范
description: commit message 必须用 Conventional Commits 格式（feat/fix 等类型前缀），因 CI 靠前缀自动生成 changelog
type: feedback
---

commit message 必须用 Conventional Commits 格式，加 `feat`/`fix` 等类型前缀。
...
</system-reminder>
```

开头的保存时间用「今天 / 昨天 / N 天前」的相对说法，而不是绝对日期。模型对「5 天前」的敏感度远高于「2026-07-01」，后者还得先和 system prompt 里的今天日期做一轮减法。超过一天的记忆，开头会换成一段更重的警告：

```
这条记忆已保存 5 天。记忆是写入当时的快照，不是实时状态——其中关于代码行为、
文件位置的描述可能已经过期，先核对当前代码再当作事实使用。
```

这和前面指令里「引用记忆前先验证」是同一件事的两头：指令定了原则，注入时再按新鲜度加提醒，越旧的记忆越要先核对再信。

召回还有几个细节：同一条记忆在一个会话里只注入一次，`SessionState` 里一个 set 做去重；输入太短（「继续」「好的」这种）多半是承接上文，不值得为它发一次召回请求，直接跳过；每次召回都会在终端回显一行灰色提示，就是开头演示里那行「召回记忆」，让你能感知到记忆确实在工作。

## 后台提炼，对话之外自动积累

到这里，用户说「记住 X」模型会存，相关时也能召回。但指望用户天天说「记住」不现实，最有价值的信号往往藏在日常的纠正里：

主对话的模型嘴上说「明白了」，手上正忙着改代码，多数时候不会想起来存记忆。等它忙完，这条纠正就沉在历史消息里，会话一结束就没人再理会了。

所以每轮对话结束后，后台会 fork 一份对话交给另一个 agent 复查：刚才的对话里有没有值得保存的东西？

我们之前讲过 [Fork Agent 的原理](https://labuladong.online/zh/ai-coding/basics/fork-agent/)，其实没有任何魔法。LLM API 是无状态的，所谓「一段对话」就是一个 messages 列表，每次请求都会把完整历史重发一遍。

所以 fork 一份对话，就是再初始化一个 `Agent` 实例，把主对话的 history 复制一份作为 `message_history` 传给它，然后追加一条指令即可：

```
await fork_agent.run("你负责从上述对话提炼记忆...", message_history=list(state.history))
```

至于历史为什么要使用 `list(...)` 传入列表副本，是因为它在后台运行，避免主对话继续追加新消息时影响到它。

上面演示里最后那行「后台提炼保存了记忆」，就是它完成后的回显，`feedback_js_const_priority.md` 这个文件是它自动生成的。

fork agent 的配置在 ：模型和静态 instructions 与主 agent 是同一份，还挂着完整的对话历史，所以它继承了主对话的全部上下文，也遵守同一份记忆约定。但他的工具只支持文件的读、写、编辑，而且对文件写入做了约束：

```
@fork_hooks.on.tool_execute
async def _memory_write_gate(ctx, *, call, tool_def, args, handler):
    # 读放行
    if call.tool_name == "read_file":
        return await handler(args)
    # 写只允许记忆目录内
    if call.tool_name in ("write_file", "edit_file") and store.is_memory_path(str(args.get("path", ""))):
        return await handler(args)
    # 其余一律拒绝：后台静默运行，没有审批弹窗可以回退
    return f"后台记忆 agent 只允许写记忆目录内的文件，这次 {call.tool_name} 调用被拒绝。"
```

后台 agent 绝不能碰用户的项目，因为它在后台静默运行，没有用户审批弹窗可以兜底，这道闸门就是安全防线，避免误改用户的项目。另外用 `UsageLimits` 限制了单次运行最多 10 次模型请求，防止它意外消耗太多 token。

提炼指令追加在 fork 出的对话末尾，几个关键约束：

- 只能使用对话里出现的内容，不要再花回合去调查验证
- 回合数有限，第一轮把可能要更新的文件并行读完，第二轮并行写入（写入文件之前必须先读取，这是写入工具的约束）
- 没有值得保存的就直接回复「无需保存」，不要保存无意义的记忆

指令末尾还预注入了现有记忆的清单，要求它优先更新已有文件，而不是新建重复的。以刚才教过 commit 规范的那个项目为例，追加给 fork agent 的提炼指令渲染出来长这样：

```
你现在是记忆提取子代理。分析上面的对话，用其中的内容更新你的持久记忆。

你只能使用对话里出现的内容来更新记忆。不要花任何回合去进一步调查验证——不要读源码
确认某个模式是否存在，也不要跑命令。
你的回合数有限。edit_file 之前必须先 read_file 同一个文件，所以高效的策略是：
第一轮把可能要更新的文件并行读完，第二轮并行写入，不要读写交错拖回合。
该记什么、不该记什么、怎么保存，遵循 system prompt 里记忆系统的约定；没有值得保存的
内容就直接回复「无需保存」，不要为了保存而保存。

## 现有记忆文件

- [feedback] commit_convention.md（2026-07-06）：commit message 必须用 Conventional Commits 格式（feat/fix 等类型前缀），因 CI 靠前缀自动生成 changelog

写之前先对照这份清单——更新已有文件，而不是新建重复的。
```

清单里已经有 commit_convention.md 了，这轮对话如果又聊到 commit 相关的新要求，fork agent 就会改写这个文件，而不是再建一个近似重复的新文件。

整个调度是在后台静默运行的。每轮对话一结束，`main.py` 就调用 `schedule` 把记忆提炼任务放到后台运行，用户接着聊下一轮，完全无感：

```
def schedule(state, new_messages) -> None:
    # 上一轮的后台任务还没跑完就跳过这一轮：
    # 两个提炼并发读同一份清单，会写出重复记忆
    if any(not t.done() for t in _background_tasks):
        return
    task = asyncio.create_task(
        _run_background(list(state.history), list(new_messages), state.session_id)
    )
    _background_tasks.add(task)
    task.add_done_callback(_background_tasks.discard)
```

后台记忆提取任务要先处理一个冲突点：如果用户这轮明确说了「记住 X」，主对话已经自己写过记忆，后台再提炼一遍就会写出重复的记忆。

所以开跑前先检查本轮消息，主对话记过就跳过提炼：

```
async def _run_background(history: list, new_messages: list, session_id: str) -> None:
    try:
        # 主对话这轮已经自己写过记忆，就不再重复提炼
        if not store.has_memory_writes(new_messages):
            await _extract(history)
        # 提炼之后顺带检查，是不是到了该定期合并记忆的时候
        await dream(history, session_id=session_id)
    except Exception as e:
        # 后台任务失败不打扰主流程，提示一行即可
        print_step("[yellow]⚠ memory[/]", f"[yellow]后台记忆任务出错：{type(e).__name__}: {e}[/]")
```

`has_memory_writes` 的实现就是扫一遍本轮消息里的工具调用，看有没有 `write_file` / `edit_file` 的目标路径落在记忆目录内。

另外，程序退出前会等在途的后台任务最多 60 秒收尾，避免后台记忆提取任务写文件写到一半被终止，导致记忆内容损坏。

这个 `await dream()` 的调用是什么作用呢？下面就来介绍。

## 定期合并，防止记忆碎片化

之前讲的记忆提炼是按轮进行的，很容易产生记忆碎片。

比如周一存了「commit 要加类型前缀」，周三存了「commit 的标题行不超过 50 字符」，周五又存了「commit 的正文要写清改动动机」，三条 commit 约定躺在三个文件里，各占一行索引。日子一长，记忆目录就变成一堆碎片。

解法也很简单，就是隔一段时间做一次全局整理。

[Claude Code 自动记忆系统](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/) 里把「记忆整理」这一步叫 dream，就像人睡觉时整理白天的记忆一样，把碎片化记忆沉淀成结构化的记忆，非常形象。

我们参照 Claude Code，也把这个步骤称为 dream。干活的还是上一节那个后台 fork agent，只是这次给它的指令换成四个阶段：

- **盘点**：读 MEMORY.md 和现有文件清单，粗读可能重叠的记忆
- **收集**：找出同主题分散、互相矛盾、明显过期的记忆
- **合并**：同主题收进一个文件；相对日期换算成绝对日期；被证伪的删掉；被合并的旧文件清空，空文件不再参与召回
- **修剪**：重写 MEMORY.md，保持在 200 行以内，过长的索引行把细节挪回记忆文件

```
# Dream：记忆整理

现在做一次 dream——对你的记忆文件做一轮回顾整理，把最近积累的东西沉淀成持久、
组织良好的记忆，让未来的会话能快速进入状态。

记忆目录：~/.my-claude-code/projects/<项目路径>/memory
目录已经存在，直接写即可，不要 mkdir。

---

## 第一阶段：盘点

- 读 MEMORY.md，了解当前的索引
- 对照下面的清单，粗读可能重叠或过期的记忆文件——之后是改进它们，而不是另写重复的

现有记忆文件清单：
- [feedback] commit_convention.md（2026-07-06）：commit message 必须用 Conventional Commits 格式（feat/fix 等类型前缀），因 CI 靠前缀自动生成 changelog
- [feedback] feedback_commit_body_why.md（2026-06-30）：commit 正文要解释为什么改，而不是复述改了什么
- [feedback] feedback_commit_subject_length.md（2026-06-27）：commit message 标题行控制在 50 字符以内

## 第二阶段：收集

找出值得处理的信号：
- 同主题分散在多个文件的记忆
- 互相矛盾的记忆
- 和当前事实冲突、明显过期的记忆

## 第三阶段：合并

对每个值得保留的主题，写入或更新记忆文件。重点：
- 把新信号合并进已有主题文件，而不是新建近似重复的文件；同主题只是场景不同的多条记忆，
  也收进同一个文件分条列出（比如三条 commit message 相关的约定合并成一条「commit 规范」）
- 「昨天」「下周」这类相对日期换算成绝对日期，时间过去之后依然可读
- 删除被证伪的事实——当下的观察推翻了旧记忆，就从源头改掉
- 被合并掉的旧文件用 write_file 清空（空文件不再参与召回）

## 第四阶段：修剪

更新 MEMORY.md，让它保持在 200 行、25KB 以内。它是索引，不是内容堆放处——每条一行、
150 字符以内：`- [标题](文件名.md) — 一句话钩子`。绝不要把记忆内容直接写进去。
- 删掉指向已过期、已清空、已被取代记忆的行
- 超过 200 字符的索引行说明内容装错了地方：缩短这行，细节挪进记忆文件
- 给新的重要记忆补上指向行
- 两个文件说法冲突时，修正错的那个

---

最后简短总结这次合并了什么、更新了什么、修剪了什么。如果记忆本来就很紧凑没有变化，直接说明。
```

自动触发有两道闸门：距上次合并至少 24 小时，且期间至少有 5 个会话有过活动，这两点同时满足，才会触发记忆整理。

那「上次合并的时间」存在哪？这里用了个取巧的办法：每次合并完成后，touch 一下记忆目录里的 `.consolidate-lock` 空文件。

文件系统本来就会给每个文件维护最后修改时间（mtime），touch 的作用就是把 mtime 更新成当前时间。

于是这个空文件本身就是一个时间戳：想知道上次合并是什么时候，读它的 mtime 就行，不需要设计文件格式，连内容都不用写：

```
def _dream_due(current_session_id: str) -> bool:
    # 创建锁文件，mtime 就是记忆合并的时间
    lock = _lock_path()
    last = lock.stat().st_mtime if lock.exists() else 0.0
    if time.time() - last < DREAM_MIN_HOURS * 3600:
        return False
    # 数一数上次合并之后动过的会话文件
    touched = [
        p for p in session.project_dir().glob("*.jsonl")
        if p.stem != current_session_id and p.stat().st_mtime > last
    ]
    # 超过 24 小时，且超过 DREAM_MIN_SESSIONS 个会话有更新，才触发记忆整理
    return len(touched) >= DREAM_MIN_SESSIONS
```

`dream` 函数先检查是否需要记忆整理，然后向 Fork Agent 下达记忆整理 Prompt：

```
async def dream(history: list, *, force: bool = False, session_id: str = "") -> None:
    # 自动触发要过闸门，/dream 命令用 force 立即执行
    if not force and not _dream_due(session_id):
        return
    headers = store.scan_memory_files()
    if not headers:
        return
    # 启动 fork agent，执行 dream 整理指令
    result = await fork_agent.run(
        _DREAM_PROMPT.format(memory_dir=store.memory_dir(), manifest=store.format_manifest(headers)),
        message_history=history,
        deps=_fork_deps(),
        usage_limits=UsageLimits(request_limit=MAX_FORK_REQUESTS),
    )
    # touch 锁文件，把这次合并的时间记在 mtime 上
    _lock_path().touch()
    print_step("[cyan]✦ memory[/]", f"[cyan dim]{result.output}[/]")
```

假设记忆目录里塞了上面那三条不同日期记录下来的 git commit 约定，然后用 `/dream` 手动整理：

整理之后的 MEMORY.md 只剩一行：

```
- [Git commit 规范](commit_convention.md) — 格式(Conventional Commits)，标题 ≤50 字符，正文要写明修改动机
```

## 总结

把整条链路串起来：

- 每条记忆是一个带 frontmatter 的 markdown 文件，MEMORY.md 做索引，按项目隔离
- 不加新工具，一段 system prompt 指令教会模型用现成的文件工具读写记忆，权限层对记忆目录静默放行
- 读取分两级：索引每轮常驻上下文，正文靠一次独立的 LLM 请求按需召回，旧记忆自带新鲜度警告
- 每轮对话后 fork 出后台 agent 提炼漏记的信号，定期 dream 合并碎片、修剪索引

回到开头的问题，文件式和 mem0 向量式怎么选，现在可以给出完整的对比了：

<table><thead><tr><th style="text-align: center;"></th><th style="text-align: center;">文件式</th><th style="text-align: center;">向量式（mem0）</th></tr></thead><tbody><tr><td style="text-align: center;">存储</td><td style="text-align: center;">markdown 文件</td><td style="text-align: center;">向量库（可选图库）</td></tr><tr><td style="text-align: center;">依赖</td><td style="text-align: center;">文件系统</td><td style="text-align: center;">torch、chromadb、embedding 模型，GB 级</td></tr><tr><td style="text-align: center;">召回</td><td style="text-align: center;">LLM 对着清单挑</td><td style="text-align: center;">embedding 相似度检索</td></tr><tr><td style="text-align: center;">矛盾处理</td><td style="text-align: center;">直接改写文件，天然覆盖</td><td style="text-align: center;">additive 只增不改，应用层自己消解</td></tr><tr><td style="text-align: center;">可读可改</td><td style="text-align: center;">文件方便读写和修改</td><td style="text-align: center;">只能借助检索接口进行读写</td></tr><tr><td style="text-align: center;">适合规模</td><td style="text-align: center;">几十上百条</td><td style="text-align: center;">几千上万条</td></tr><tr><td style="text-align: center;">适用场景</td><td style="text-align: center;">个人 / 本地 Agent</td><td style="text-align: center;">多用户产品化服务</td></tr></tbody></table>

个人 Coding Agent 的记忆量级小、更新频繁、需要人随时介入检查，文件式的每一项特性都更加适合。哪天你要给面向海量用户的产品加记忆，向量式的那些重依赖才开始物有所值。
