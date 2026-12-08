> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/task-management/](https://labuladong.online/zh/ai-coding/coding-agent/task-management/)

# 让 Agent 跟踪多步任务

[让 Agent 主动向你提问](https://labuladong.online/zh/ai-coding/coding-agent/ask-user-question/) 解决的是Agent 向用户提问的场景：需求不清楚时，Agent 停下来反问你，而不是自己瞎猜着往下走。

但还有一类问题没解决：任务一旦变复杂，Agent 跑着跑着容易丢步骤。

比如你让它重构一个模块，说好了要分 8 个步骤完成，但它可能干完前两步就开始跳到第五个步骤，中间漏掉的活儿再也捡不回来。

或者任务执行到一半触发了 [上下文压缩](https://labuladong.online/zh/ai-coding/claude-code/context-compaction/)，原本定好的执行计划被摘要压缩，模型很可能忘记关键步骤。而且你作为旁观者盯着黑乎乎的命令行，也看不出它现在做到哪一步、还剩几步。

这几个问题的核心是：**Agent 的计划从来没有独立存在过，一直混在历史 messages 里**。对话一长模型自己可能都翻不出来，触发压缩就容易丢失，对用户来说也很难直观的看到。

解法是把这份计划从藏在对话里挪出来，变成一份独立、看得见的状态。这一篇就给 Agent 加上一组任务管理工具，让它自己把多步任务拆成 task 列表存下来，井然有序地完成多步任务。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

<div class="my-6" data-playground-id="task-mgmt" data-project-container="true" data-project-slug="coding-agent-task-management"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="my-claude-code 任务管理完整项目">my-claude-code 任务管理完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="agent/tools/tasks.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="tasks.py">tasks.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ3q ͼ16 ͼ3m ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 1702px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 14px;">2</div><div class="cm-gutterElement" style="height: 14px;">3</div><div class="cm-gutterElement" style="height: 14px;">4</div><div class="cm-gutterElement" style="height: 14px;">5</div><div class="cm-gutterElement" style="height: 14px;">6</div><div class="cm-gutterElement" style="height: 14px;">7</div><div class="cm-gutterElement" style="height: 14px;">8</div><div class="cm-gutterElement" style="height: 14px;">9</div><div class="cm-gutterElement" style="height: 14px;">10</div><div class="cm-gutterElement" style="height: 14px;">11</div><div class="cm-gutterElement" style="height: 14px;">12</div><div class="cm-gutterElement" style="height: 14px;">13</div><div class="cm-gutterElement" style="height: 14px;">14</div><div class="cm-gutterElement" style="height: 14px;">15</div><div class="cm-gutterElement" style="height: 14px;">16</div><div class="cm-gutterElement" style="height: 14px;">17</div><div class="cm-gutterElement" style="height: 14px;">18</div><div class="cm-gutterElement" style="height: 14px;">19</div><div class="cm-gutterElement" style="height: 14px;">20</div><div class="cm-gutterElement" style="height: 14px;">21</div><div class="cm-gutterElement" style="height: 14px;">22</div><div class="cm-gutterElement" style="height: 14px;">23</div><div class="cm-gutterElement" style="height: 14px;">24</div><div class="cm-gutterElement" style="height: 14px;">25</div><div class="cm-gutterElement" style="height: 14px;">26</div><div class="cm-gutterElement" style="height: 14px;">27</div><div class="cm-gutterElement" style="height: 14px;">28</div><div class="cm-gutterElement" style="height: 14px;">29</div><div class="cm-gutterElement" style="height: 14px;">30</div><div class="cm-gutterElement" style="height: 14px;">31</div><div class="cm-gutterElement" style="height: 14px;">32</div><div class="cm-gutterElement" style="height: 14px;">33</div><div class="cm-gutterElement" style="height: 14px;">34</div><div class="cm-gutterElement" style="height: 14px;">35</div><div class="cm-gutterElement" style="height: 14px;">36</div><div class="cm-gutterElement" style="height: 14px;">37</div><div class="cm-gutterElement" style="height: 14px;">38</div><div class="cm-gutterElement" style="height: 14px;">39</div><div class="cm-gutterElement" style="height: 14px;">40</div><div class="cm-gutterElement" style="height: 14px;">41</div><div class="cm-gutterElement" style="height: 14px;">42</div><div class="cm-gutterElement" style="height: 14px;">43</div><div class="cm-gutterElement" style="height: 14px;">44</div><div class="cm-gutterElement" style="height: 14px;">45</div><div class="cm-gutterElement" style="height: 14px;">46</div><div class="cm-gutterElement" style="height: 14px;">47</div><div class="cm-gutterElement" style="height: 14px;">48</div><div class="cm-gutterElement" style="height: 14px;">49</div><div class="cm-gutterElement" style="height: 14px;">50</div><div class="cm-gutterElement" style="height: 14px;">51</div><div class="cm-gutterElement" style="height: 14px;">52</div><div class="cm-gutterElement" style="height: 14px;">53</div><div class="cm-gutterElement" style="height: 14px;">54</div><div class="cm-gutterElement" style="height: 14px;">55</div><div class="cm-gutterElement" style="height: 14px;">56</div><div class="cm-gutterElement" style="height: 14px;">57</div><div class="cm-gutterElement" style="height: 14px;">58</div><div class="cm-gutterElement" style="height: 14px;">59</div><div class="cm-gutterElement" style="height: 14px;">60</div><div class="cm-gutterElement" style="height: 14px;">61</div><div class="cm-gutterElement" style="height: 14px;">62</div><div class="cm-gutterElement" style="height: 14px;">63</div><div class="cm-gutterElement" style="height: 14px;">64</div><div class="cm-gutterElement" style="height: 14px;">65</div><div class="cm-gutterElement" style="height: 14px;">66</div><div class="cm-gutterElement" style="height: 14px;">67</div><div class="cm-gutterElement" style="height: 14px;">68</div><div class="cm-gutterElement" style="height: 14px;">69</div><div class="cm-gutterElement" style="height: 14px;">70</div><div class="cm-gutterElement" style="height: 14px;">71</div><div class="cm-gutterElement" style="height: 14px;">72</div><div class="cm-gutterElement" style="height: 14px;">73</div><div class="cm-gutterElement" style="height: 14px;">74</div><div class="cm-gutterElement" style="height: 14px;">75</div><div class="cm-gutterElement" style="height: 14px;">76</div><div class="cm-gutterElement" style="height: 14px;">77</div><div class="cm-gutterElement" style="height: 14px;">78</div><div class="cm-gutterElement" style="height: 14px;">79</div><div class="cm-gutterElement" style="height: 14px;">80</div><div class="cm-gutterElement" style="height: 14px;">81</div><div class="cm-gutterElement" style="height: 14px;">82</div><div class="cm-gutterElement" style="height: 14px;">83</div><div class="cm-gutterElement" style="height: 14px;">84</div><div class="cm-gutterElement" style="height: 14px;">85</div><div class="cm-gutterElement" style="height: 14px;">86</div><div class="cm-gutterElement" style="height: 14px;">87</div><div class="cm-gutterElement" style="height: 14px;">88</div><div class="cm-gutterElement" style="height: 14px;">89</div><div class="cm-gutterElement" style="height: 14px;">90</div><div class="cm-gutterElement" style="height: 14px;">91</div><div class="cm-gutterElement" style="height: 14px;">92</div><div class="cm-gutterElement" style="height: 14px;">93</div><div class="cm-gutterElement" style="height: 14px;">94</div><div class="cm-gutterElement" style="height: 14px;">95</div><div class="cm-gutterElement" style="height: 14px;">96</div><div class="cm-gutterElement" style="height: 14px;">97</div><div class="cm-gutterElement" style="height: 14px;">98</div><div class="cm-gutterElement" style="height: 14px;">99</div><div class="cm-gutterElement" style="height: 14px;">100</div><div class="cm-gutterElement" style="height: 14px;">101</div><div class="cm-gutterElement" style="height: 14px;">102</div><div class="cm-gutterElement" style="height: 14px;">103</div><div class="cm-gutterElement" style="height: 14px;">104</div><div class="cm-gutterElement" style="height: 14px;">105</div><div class="cm-gutterElement" style="height: 14px;">106</div><div class="cm-gutterElement" style="height: 14px;">107</div><div class="cm-gutterElement" style="height: 14px;">108</div><div class="cm-gutterElement" style="height: 14px;">109</div><div class="cm-gutterElement" style="height: 14px;">110</div><div class="cm-gutterElement" style="height: 14px;">111</div><div class="cm-gutterElement" style="height: 14px;">112</div><div class="cm-gutterElement" style="height: 14px;">113</div><div class="cm-gutterElement" style="height: 14px;">114</div><div class="cm-gutterElement" style="height: 14px;">115</div><div class="cm-gutterElement" style="height: 14px;">116</div><div class="cm-gutterElement" style="height: 14px;">117</div><div class="cm-gutterElement" style="height: 14px;">118</div><div class="cm-gutterElement" style="height: 14px;">119</div><div class="cm-gutterElement" style="height: 14px;">120</div><div class="cm-gutterElement" style="height: 14px;">121</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 336px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 196px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 98px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 182px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 238px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 126px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">Task 工具：task_create / task_list / task_get / task_update，四个都通过 ctx.deps.tasks_store 操作底层的文件式 TasksStore。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">模型用它们把多步任务拆成 pending task、把正在做的那条切到 in_progress、做完切 completed。</span></div><div class="cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">dataclasses</span> <span class="ͼ18">import</span> <span class="ͼ19">asdict</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">typing</span> <span class="ͼ18">import</span> <span class="ͼ19">Literal</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_ai</span> <span class="ͼ18">import</span> <span class="ͼ19">RunContext</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_ai</span><span class="ͼ1e">.</span><span class="ͼ19">exceptions</span> <span class="ͼ18">import</span> <span class="ͼ19">ModelRetry</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ1e">.</span><span class="ͼ1e">.</span><span class="ͼ19">deps</span> <span class="ͼ18">import</span> <span class="ͼ19">AgentDeps</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 工具层接受 4 个状态字面量：前 3 个会真落盘，'deleted' 是个伪状态信号，命中后走 store.delete() 直接删文件</span></div><div class="cm-line"><span class="ͼ19">TaskUpdateStatus</span> <span class="ͼ1e">=</span> <span class="ͼ19">Literal</span><span class="ͼ1e">[</span><span class="ͼ1g">"pending"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"in_progress"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"completed"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"deleted"</span><span class="ͼ1e">]</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># task_list 只回这几个字段，够用来挑下一条 task；不带 description 防止每次列表都把长文本灌回 prompt 反复刷屏</span></div><div class="cm-line"><span class="ͼ19">_SUMMARY_FIELDS</span> <span class="ͼ1e">=</span> <span class="ͼ1e">(</span><span class="ͼ1g">"id"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"subject"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"status"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"blocked_by"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">task_create</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">ctx</span>: <span class="ͼ19">RunContext</span><span class="ͼ1e">[</span><span class="ͼ19">AgentDeps</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">subject</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">description</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">active_form</span>: <span class="ͼ19">str</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">dict</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    在 task 列表里建一条结构化 task。遇到 3 步以上的复杂任务、用户列了一串待办、或者你想跟踪进度向用户体现严谨时，主动用它建 task；只有 1 步的小事或纯聊天就不要建 task，建了反而碍事。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    新建的 task 默认 status='pending'。开始做某条之前用 task_update 切到 'in_progress'，做完立刻切 'completed'。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    Args:</span></div><div class="cm-line"><span class="ͼ1g">        subject: 简短的祈使句标题（如 "修复登录 bug"）</span></div><div class="cm-line"><span class="ͼ1g">        description: 这条 task 到底要做什么</span></div><div class="cm-line"><span class="ͼ1g">        active_form: 切到 in_progress 时显示在状态行里的进行时短语（如 "正在修复登录 bug"）；不传就显示 subject</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">store</span> <span class="ͼ1e">=</span> <span class="ͼ19">ctx</span><span class="ͼ1e">.</span><span class="ͼ19">deps</span><span class="ͼ1e">.</span><span class="ͼ19">tasks_store</span></div><div class="cm-line"> <span class="ͼ19">task_id</span> <span class="ͼ1e">=</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">create</span><span class="ͼ1e">(</span><span class="ͼ19">subject</span><span class="ͼ1e">=</span><span class="ͼ19">subject</span><span class="ͼ1e">,</span> <span class="ͼ19">description</span><span class="ͼ1e">=</span><span class="ͼ19">description</span><span class="ͼ1e">,</span> <span class="ͼ19">active_form</span><span class="ͼ1e">=</span><span class="ͼ19">active_form</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1e">{</span><span class="ͼ1g">"id"</span>: <span class="ͼ19">task_id</span><span class="ͼ1e">,</span> <span class="ͼ1g">"subject"</span>: <span class="ͼ19">subject</span><span class="ͼ1e">}</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">task_list</span><span class="ͼ1e">(</span><span class="ͼ19">ctx</span>: <span class="ͼ19">RunContext</span><span class="ͼ1e">[</span><span class="ͼ19">AgentDeps</span><span class="ͼ1e">]</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">list</span><span class="ͼ1e">[</span><span class="ͼ19">dict</span><span class="ͼ1e">]</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    列出所有 task 的精简摘要。用来看还有什么待办、谁在进行中、谁已经完成——通常做完一条 task 后调一次，看下一条做哪个。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    优先按 id 从小到大做，前面的 task 往往为后面的搭好上下文。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1e">[</span><span class="ͼ1e">{</span><span class="ͼ19">k</span>: <span class="ͼ1c">asdict</span><span class="ͼ1e">(</span><span class="ͼ19">t</span><span class="ͼ1e">)</span><span class="ͼ1e">[</span><span class="ͼ19">k</span><span class="ͼ1e">]</span> <span class="ͼ18">for</span> <span class="ͼ19">k</span> <span class="ͼ17">in</span> <span class="ͼ19">_SUMMARY_FIELDS</span><span class="ͼ1e">}</span> <span class="ͼ18">for</span> <span class="ͼ19">t</span> <span class="ͼ17">in</span> <span class="ͼ19">ctx</span><span class="ͼ1e">.</span><span class="ͼ19">deps</span><span class="ͼ1e">.</span><span class="ͼ19">tasks_store</span><span class="ͼ1e">.</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">]</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">task_get</span><span class="ͼ1e">(</span><span class="ͼ19">ctx</span>: <span class="ͼ19">RunContext</span><span class="ͼ1e">[</span><span class="ͼ19">AgentDeps</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span> <span class="ͼ19">task_id</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">dict</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    取回单条 task 的完整内容：subject / description / status / blocks / blocked_by。开始做一条 task 之前调一次拿完整描述，或者用来理清依赖关系。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    Args:</span></div><div class="cm-line"><span class="ͼ1g">        task_id: 要查询的 task id</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">task</span> <span class="ͼ1e">=</span> <span class="ͼ19">ctx</span><span class="ͼ1e">.</span><span class="ͼ19">deps</span><span class="ͼ1e">.</span><span class="ͼ19">tasks_store</span><span class="ͼ1e">.</span><span class="ͼ1c">get</span><span class="ͼ1e">(</span><span class="ͼ19">task_id</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">task</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ18">raise</span> <span class="ͼ1c">ModelRetry</span><span class="ͼ1e">(</span><span class="ͼ1g">f"task #</span><span class="ͼ1e">{</span><span class="ͼ19">task_id</span><span class="ͼ1e">}</span><span class="ͼ1g"> 不存在，可以先 task_list 看看现在有哪些 task"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1c">asdict</span><span class="ͼ1e">(</span><span class="ͼ19">task</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">task_update</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">ctx</span>: <span class="ͼ19">RunContext</span><span class="ͼ1e">[</span><span class="ͼ19">AgentDeps</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">task_id</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">status</span>: <span class="ͼ19">TaskUpdateStatus</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">subject</span>: <span class="ͼ19">str</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">description</span>: <span class="ͼ19">str</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">active_form</span>: <span class="ͼ19">str</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">add_blocks</span>: <span class="ͼ19">list</span><span class="ͼ1e">[</span><span class="ͼ19">str</span><span class="ͼ1e">]</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">add_blocked_by</span>: <span class="ͼ19">list</span><span class="ͼ1e">[</span><span class="ͼ19">str</span><span class="ͼ1e">]</span> <span class="ͼ1e">|</span> <span class="ͼ17">None</span> <span class="ͼ1e">=</span> <span class="ͼ17">None</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">dict</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    更新已有 task 的字段。最常见的用法是开工前切 status='in_progress'、做完立刻切 'completed'——做完了不要让 task 一直挂在 in_progress。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    传 status='deleted' 会直接把这条 task 删掉（JSON 文件被删，不会留下 status='deleted' 的记录）。用于一开始建错了、或者后来不再需要的 task。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    实现没做完、测试还在挂、或者遇到没解决的错误，不要切 'completed'，让它继续挂在 'in_progress'，并把卡住的问题告诉用户。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">    Args:</span></div><div class="cm-line"><span class="ͼ1g">        task_id: 要更新的 task id</span></div><div class="cm-line"><span class="ͼ1g">        status: 'pending' / 'in_progress' / 'completed' / 'deleted'；'deleted' 会触发删除而不会被存进去</span></div><div class="cm-line"><span class="ͼ1g">        subject: 新标题；不需要改就别传</span></div><div class="cm-line"><span class="ͼ1g">        description: 新描述</span></div><div class="cm-line"><span class="ͼ1g">        active_form: 新的进行时短语</span></div><div class="cm-line"><span class="ͼ1g">        add_blocks: 哪些 task 阻塞在这条上（追加，不覆盖）</span></div><div class="cm-line"><span class="ͼ1g">        add_blocked_by: 这条要等哪些 task 先做完（追加，不覆盖）</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">store</span> <span class="ͼ1e">=</span> <span class="ͼ19">ctx</span><span class="ͼ1e">.</span><span class="ͼ19">deps</span><span class="ͼ1e">.</span><span class="ͼ19">tasks_store</span></div><div class="cm-line"> <span class="ͼ19">task</span> <span class="ͼ1e">=</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">get</span><span class="ͼ1e">(</span><span class="ͼ19">task_id</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">task</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ18">raise</span> <span class="ͼ1c">ModelRetry</span><span class="ͼ1e">(</span><span class="ͼ1g">f"task #</span><span class="ͼ1e">{</span><span class="ͼ19">task_id</span><span class="ͼ1e">}</span><span class="ͼ1g"> 不存在，可以先 task_list 看看现在有哪些 task"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 'deleted' 是个伪状态信号，命中后直接删除文件，下面其他字段的改动都没意义</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">status</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"deleted"</span>:</div><div class="cm-line"> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">delete</span><span class="ͼ1e">(</span><span class="ͼ19">task_id</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1e">{</span><span class="ͼ1g">"success"</span>: <span class="ͼ17">True</span><span class="ͼ1e">,</span> <span class="ͼ1g">"task_id"</span>: <span class="ͼ19">task_id</span><span class="ͼ1e">,</span> <span class="ͼ1g">"deleted"</span>: <span class="ͼ17">True</span><span class="ͼ1e">}</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 收集本次真正要改的字段（None 表示「不传 = 不改」），再交给 store.update 落盘</span></div><div class="cm-line"> <span class="ͼ19">candidates</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span></div><div class="cm-line"> <span class="ͼ1g">"status"</span>: <span class="ͼ19">status</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"subject"</span>: <span class="ͼ19">subject</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"description"</span>: <span class="ͼ19">description</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"active_form"</span>: <span class="ͼ19">active_form</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"add_blocks"</span>: <span class="ͼ19">add_blocks</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"add_blocked_by"</span>: <span class="ͼ19">add_blocked_by</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ19">fields</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span><span class="ͼ19">k</span>: <span class="ͼ19">v</span> <span class="ͼ18">for</span> <span class="ͼ19">k</span><span class="ͼ1e">,</span> <span class="ͼ19">v</span> <span class="ͼ17">in</span> <span class="ͼ19">candidates</span><span class="ͼ1e">.</span><span class="ͼ1c">items</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> <span class="ͼ18">if</span> <span class="ͼ19">v</span> <span class="ͼ17">is</span> <span class="ͼ17">not</span> <span class="ͼ17">None</span><span class="ͼ1e">}</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">fields</span>:</div><div class="cm-line"> <span class="ͼ18">raise</span> <span class="ͼ1c">ModelRetry</span><span class="ͼ1e">(</span><span class="ͼ1g">"task_update 没传任何要改的字段，至少要传 status / subject / description / active_form / add_blocks / add_blocked_by 中的一个"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ19">updated</span> <span class="ͼ1e">=</span> <span class="ͼ19">store</span><span class="ͼ1e">.</span><span class="ͼ1c">update</span><span class="ͼ1e">(</span><span class="ͼ19">task_id</span><span class="ͼ1e">,</span> <span class="ͼ17">**</span><span class="ͼ19">fields</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1e">{</span></div><div class="cm-line"> <span class="ͼ1g">"success"</span>: <span class="ͼ17">True</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"task_id"</span>: <span class="ͼ19">task_id</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"updated_fields"</span>: <span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">fields</span><span class="ͼ1e">.</span><span class="ͼ1c">keys</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"task"</span>: <span class="ͼ1c">asdict</span><span class="ͼ1e">(</span><span class="ͼ19">updated</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">}</span></div><div class="cm-line"><br/></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动：

```
export API_KEY="你的 DeepSeek API Key"
python main.py
```

先看一个演示场景。给 Agent 派一个多步骤的需求，看它怎么拆任务、切状态：

留意输入框上方那块面板：

```
  ▶ 搭好 typer 入口
  ☐ 实现 JSON 文件读写
  ☐ 实现 add/list/done 三个子命令
```

`▶` 是正在进行，`☐` 是 pending。Agent 每次切状态，面板都会跟着变。等三条都做完，面板上就全是带删除线的 `✔`，一目了然。

这次新增和修改了这些代码：

```
coding-agent-task-management/
├── tasks_store.py         # ← 新增：task 文件存储 + ID 自增
├── permissions.py         # ← 改动：task_* 工具加入只读白名单
├── agent/
│   ├── deps.py            # ← 改动：deps 多带一个 TasksStore
│   ├── hooks.py           # ← 改动：加 task 提醒注入
│   ├── reminders.py       # ← 改动：加 build_task_reminder_text
│   └── tools/
│       └── tasks.py       # ← 新增：四个 task 工具
└── ui/
    └── input_ui.py        # ← 改动：HSplit 多挂一个 task 面板
```

下面分四节展开：四个工具的职责分工、文件式持久化的设计、`system-reminder` 反向注入、TUI 面板。

## 四个任务工具的职责划分

任务管理对外的接口是四个工具：

- `task_create`：新建一条 pending 状态的 task
- `task_list`：扫一眼任务列表的精简摘要
- `task_get`：拉单条 task 的完整内容
- `task_update`：更新字段（含状态切换、追加依赖、删除）

你可能会问：为什么不做一个万能 task 工具，所有操作都塞进去？

因为工具的粒度对模型行为是有引导作用的。粒度细一些，模型知道在不同时机用不同的工具，节奏自然就出来：

首先用 `task_list` 看一眼下一步做什么，动手做之前用 `task_update` 切换为 `in_progress` 状态，做完后设置为 `completed` 状态。如果合成一个工具，模型会偷懒把多件事捏一起，状态切换也容易遗漏。

四个工具的具体实现都在 `agent/tools/tasks.py`，这里挑  看一下，重点在 docstring：

```
def task_create(
    ctx: RunContext[AgentDeps],
    subject: str,
    description: str,
    active_form: str | None = None,
) -> dict:
    """
    在 task 列表里建一条结构化 task。遇到 3 步以上的复杂任务、
    用户列了一串待办、或者你想跟踪进度向用户体现严谨时，
    主动用它建 task；只有 1 步的小事或纯聊天就不要建 task，
    建了反而碍事。

    新建的 task 默认 status='pending'。开始做某条之前用
    task_update 切到 'in_progress'，做完立刻切 'completed'。

    Args:
        subject: 简短的祈使句标题（如 "修复登录 bug"）
        description: 这条 task 到底要做什么
        active_form: 切到 in_progress 时显示在状态行里的
            进行时短语（如 "正在修复登录 bug"）；不传就显示 subject
    """
    store = ctx.deps.tasks_store
    task_id = store.create(subject=subject, description=description, active_form=active_form)
    return {"id": task_id, "subject": subject}
```

代码本身就五行，docstring 占了大半。这部分跟 [让 Agent 主动向你提问](https://labuladong.online/zh/ai-coding/coding-agent/ask-user-question/) 的套路一样：要详细告诉模型，这个工具什么时候用、怎么用、用完之后下一步该干啥。

`task_create` 的 docstring 同时承担三件事：

- **使用边界**：3 步以上才建、纯聊天别建
- **状态的转换**：刚创建是 pending，开工前切 in_progress，做完切 completed
- **参数语义**：active_form 干嘛用

工具本身写完只完成了一半，得让 Agent 真正在合适的时候去调它们。在 `agent/core.py` 的 instructions 里加一段引导：

```
agent = Agent(
    model,
    instructions=(
        "你是一个编程助手。..."
        # 前面对 Agent 身份的描述不变

        # 新增对任务管理工具的引导：
        "当你接到一个需要 3 步以上、或需要多次工具调用才能完成的任务时，"
        "先用 task_create 把分解出来的步骤建成 pending task，"
        "开工前用 task_update 把要做的那条切到 in_progress，做完切 completed。"
        "若任务琐碎（1-2 步、纯对话、纯查询），不要建 task。"
    ),
)
```

到这里模型就有了一组拆任务、切状态的工具。

但下面还有三个问题要解决：任务怎么存储、如何提醒模型待办的任务有哪些、用户怎么看到。

## 持久化任务

任务管理工具背后需要一个持久化的存储层，因为 task 列表的生命周期跨越多轮对话，甚至需要在 [/resume 恢复会话](https://labuladong.online/zh/ai-coding/coding-agent/resume/) 时一并恢复。

整个存储就是一个目录加几个 JSON 文件：

```
~/.my-claude-code/tasks/<session_id>/
├── 1.json
├── 2.json
├── 3.json
└── .highwatermark
```

每条 task 一个 JSON 文件，文件名就是 task 的 id。`.highwatermark` 隐藏文件记一个整数。

为什么每条 task 单独存，不把整个 list 存进一个 JSON？

第一，结构更清晰。你随手 `cat 3.json` 就能看到第 3 条 task 的全貌，调试时不用先 parse 整个 list 再找。

第二，避免「写放大」，改一条 task 只需要动一个文件。比如不会因为更新 #3 而把 #1 和 #2 的内容也重写一遍。

要知道更新任务是靠 LLM 进行工具调用的，如果更新某一个 task 需要重写其他所有 task 的内容，就会浪费 token。

第三，并发简单。哪怕将来要支持并发写，每个文件独立锁也比全局锁好做得多。

`.highwatermark` 是个防 id 复用的小技巧，它维护一个历史最大 id 的值，确保新创建的 task id 永远增加，不会重复。

先看一下 ：

```
def create(self, subject: str, description: str, active_form: str | None = None) -> str:
    # id = max(当前所有 id, 历史最大 id) + 1，删过的 id 永不复用
    current_max = max((int(tid) for tid in self._tasks), default=0)
    next_id = max(current_max, self._highwatermark) + 1
    task = Task(
        id=str(next_id),
        subject=subject,
        description=description,
        active_form=active_form,
    )
    self._tasks[task.id] = task
    self._write(task)
    return task.id
```

如果不引入 `.highwatermark`，最朴素的写法是「下一个 id = 当前最大 id + 1」。但只要发生过删除，这条规则就会出问题。

设想这样一个场景：建了 3 条 task（id 是 1、2、3），删掉 #3，再 create 一条，新 task 也叫 #3。这时模型在历史消息里说的「先完成 #3」，到底是指被删的那条，还是新建的那条？没人说得清。

`.highwatermark` 解决这件事的办法很直接：每次删除时，如果当前最大 id 高于历史水位，就把它写进 `.highwatermark`：

```
def delete(self, task_id: str) -> None:
    if task_id not in self._tasks:
        raise KeyError(f"task #{task_id} not found")
    # 删前把当前最大 id 提进 highwatermark，
    # 下次 create 不会拿到一个"用过"的 id
    current_max = max((int(tid) for tid in self._tasks), default=0)
    if current_max > self._highwatermark:
        self._highwatermark = current_max
        self._write_highwatermark(self._highwatermark)
    del self._tasks[task_id]
    self._task_path(task_id).unlink()
```

这样一来，create 时 `next_id = max(current_max, self._highwatermark) + 1` 就能保证被删过的 id 永远不会被重新分配，历史消息中的 task id 都不会出现歧义。

## system-reminder 注入

存储搞定了，但还有个更重要的问题：**模型自己可能会忘记任务列表的存在**。

`task_create` 调完之后，task 列表确实出现在了 messages 里，但只出现一次。

Agent 接着调了几轮其他工具，messages 列表越来越长，task 列表那条消息就被埋在前面，越早期的消息存在感越弱。

如果中途还触发了一次 [上下文压缩](https://labuladong.online/zh/ai-coding/claude-code/context-compaction/)，task 列表可能直接被摘要里裁掉。

所以光放在前面让模型自己找是不够的，需要在合适的时机把当前 task 列表**重新注入一遍**，起到一个提醒的作用。

这就是 [更灵活的上下文注入机制](https://labuladong.online/zh/ai-coding/coding-agent/context-injection/) 里写过的 `system-reminder` 注入。同一个机制再用一次，只不过这次注入的内容是 task 列表。

注入触发的时机由两个轮数计数器控制：

- **沉默轮数**：上次调用 `task_create` 或 `task_update` 之后，模型已经过了多少轮没碰 task 工具
- **间隔轮数**：上次注入 task reminder 之后，又过了多少轮

目前我们设置「沉默轮数 >= 6」**且**「间隔轮数 >= 4」时才注入。

沉默轮数管的事「足够久没动过 task 才需要提醒」，间隔轮数管「上次提过别又马上提」，这两个机制避免提醒过于频繁让模型烦躁。

另外注意，这不是一次性的提醒，而是**周期性注入**：注入一条之后，间隔计数清零重新数，只要模型继续不碰 task 工具，每过「间隔轮数」就会再注入一条，直到它真的调用 `task_create` / `task_update` 为止。

而且就算当前 task 列表是空的，reminder 也照样会注入，只是提示中不带任务列表。不断提醒 Agent 还有 Task 工具可以使用，避免 Agent 迷失在复杂的长任务中。

具体实现在 `agent/hooks.py`，核心是一次 同时算出两个计数器：

```
def _scan_task_turn_counters(messages):
    since_mgmt = 0
    since_reminder = 0
    found_mgmt = False
    found_reminder = False
    for msg in reversed(messages):
        if isinstance(msg, ModelResponse):
            # 模型本轮调了 task_create / task_update 之一，沉默计数清零
            if not found_mgmt:
                for part in msg.parts:
                    if isinstance(part, ToolCallPart) and part.tool_name in _TASK_MANAGEMENT_TOOLS:
                        found_mgmt = True
                        break
                if not found_mgmt:
                    since_mgmt += 1
            if not found_reminder:
                since_reminder += 1
        elif isinstance(msg, ModelRequest) and not found_reminder:
            # 找到最近那条 reminder，since_reminder 就不用再往前数了
            if _is_task_reminder(msg):
                found_reminder = True
        if found_mgmt and found_reminder:
            break
    return since_mgmt, since_reminder
```

倒着扫一遍 history，两个计数器同时数。一旦两个都找到了来源，立刻返回，长 history 下不重复扫。

两个阈值都过了，就拼一条 reminder 塞进 messages：

```
def _build_task_reminder(ctx, messages):
    since_mgmt, since_reminder = _scan_task_turn_counters(messages)
    if since_mgmt < TASK_REMINDER_TURNS_SINCE_WRITE:
        return None
    if since_reminder < TASK_REMINDER_TURNS_BETWEEN:
        return None
    return build_task_reminder_text(ctx.deps.tasks_store)
```

`build_task_reminder_text` 拼出来的 reminder 大致长这样：

```
<system-reminder>
task 工具最近没有被使用。如果你正在处理的工作适合用 task 跟踪进度，
建议用 task_create 新建 task，用 task_update 维护状态
（开工时切 in_progress，做完切 completed）；
如果列表里有过时的 task，也可以顺手清理掉。
只在与当前工作相关时再用这些工具。
这只是一句友好的提醒——和当前工作无关的话忽略即可。

现存的 task 列表：

#1. [completed] 搭好 typer 入口
#2. [in_progress] 实现 JSON 文件读写
#3. [pending] 实现 add/list/done 三个子命令
</system-reminder>
```

注意开头那句「task 工具最近没有被使用」，扫描函数就是靠匹配这个开头来识别「上一条已经是 reminder」，构造正文时这句开头不能动。

reminder 被注入后，模型看到当前 task 列表，自然就知道接下来该继续做 #2 还是切到 #3 了，再也不会因为 task 列表埋得太深而失忆。

## 让任务对用户可见

存储和提醒解决了 Agent 自己的问题。对用户来说，还需要能一眼看到 Agent 在干什么、做到哪一步了。

我们的方案是在输入框上方挂一个常驻面板，把当前 task 列表实时画出来：

```
  ✔ 搭好 typer 入口
  ▶ 实现 JSON 文件读写
  ☐ 实现 add/list/done 三个子命令
─────────────────────────────────────
❯ █
─────────────────────────────────────
```

`✔` 是 completed（带删除线 + 灰色），`▶` 是 in_progress（黄色加粗），`☐` 是 pending（灰色），三种状态的视觉一眼能区分。

实现就是，比较简单，这里就不详细讲代码了。

## 总结

任务管理这件事的本质，是把 Agent 的隐式计划变成显式状态，并存储到磁盘上，Agent 自己看得到，用户也看得到，多步任务就不容易跑偏。

这一篇把任务管理工具加给了我们手写的 Coding Agent，几个关键点：

- 提供四个 CRUD 工具管理任务，多个细粒度的工具比一个臃肿的全能工具对模型更友好。
- 底下的存储层用多个 JSON 文件，加 `.highwatermark` 防止 id 复用。
- 自动注入任务列表让 Agent 不忘记计划。沉默轮数和间隔轮数两个阈值控制注入时机，避免过度提示的同时，让模型不会忘记任务列表。
