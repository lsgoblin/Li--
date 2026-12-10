> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/cli/](https://labuladong.online/zh/ai-coding/coding-agent/cli/)

# Coding Agent 的命令系统

从这一篇开始，我们要一步步把前面那个玩具级的 Coding Agent 改造成一个像 Claude Code 这样的工业级工具。

[用 Agent SDK 简化开发](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 那篇我们用 Pydantic AI 把 Coding Agent 重写了一遍，跑通了基本的 Agent 循环和工具调用，但工具依然很简陋，缺少最基本的交互命令。

去看一眼 Claude Code、Codex 等 CLI 工具，`/help`、`/new`、`/status` 这种以斜杠开头的命令是标配，方便用户切换会话、查看当前会话的上下文消耗等等。

所以我先把这层 CLI 的交互外壳做出来。功能本身不复杂，但它需要我们熟悉 LLM 接口的交互和 Agent SDK 提供的扩展功能。

具体来说，我们会给 Coding Agent 装上五个命令：

- `/new`：开启新会话，清空之前的对话历史
- `/status`：查看当前模型、历史消息条数、累计 token 用量
- `/help`：列出所有可用命令
- `/exit`：退出程序
- `/api-detail`：展开一轮 Agent 循环底层的每一次 LLM 调用请求，方便我们学习理解

前四个命令比较容易，`/api-detail` 稍微特殊，它要借助 [用 Agent SDK 简化开发](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 结尾讲过的 Hooks 机制去 SDK 内部把请求数据取出来。

## 先跑起来看看

完整代码如下，你下载到本地后可以直接运行：

<div class="my-6" data-playground-id="cli" data-project-container="true" data-project-slug="coding-agent-cli"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="Coding Agent CLI 完整项目">Coding Agent CLI 完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="main.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="main.py">main.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ2c ͼ16 ͼ27 ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 1232px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">99</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px;">1</div><div class="cm-gutterElement" style="height: 14px;">2</div><div class="cm-gutterElement" style="height: 14px;">3</div><div class="cm-gutterElement" style="height: 14px;">4</div><div class="cm-gutterElement" style="height: 14px;">5</div><div class="cm-gutterElement" style="height: 14px;">6</div><div class="cm-gutterElement" style="height: 14px;">7</div><div class="cm-gutterElement" style="height: 14px;">8</div><div class="cm-gutterElement" style="height: 14px;">9</div><div class="cm-gutterElement" style="height: 14px;">10</div><div class="cm-gutterElement" style="height: 14px;">11</div><div class="cm-gutterElement" style="height: 14px;">12</div><div class="cm-gutterElement" style="height: 14px;">13</div><div class="cm-gutterElement" style="height: 14px;">14</div><div class="cm-gutterElement" style="height: 14px;">15</div><div class="cm-gutterElement" style="height: 14px;">16</div><div class="cm-gutterElement" style="height: 14px;">17</div><div class="cm-gutterElement" style="height: 14px;">18</div><div class="cm-gutterElement" style="height: 14px;">19</div><div class="cm-gutterElement" style="height: 14px;">20</div><div class="cm-gutterElement" style="height: 14px;">21</div><div class="cm-gutterElement" style="height: 14px;">22</div><div class="cm-gutterElement" style="height: 14px;">23</div><div class="cm-gutterElement" style="height: 14px;">24</div><div class="cm-gutterElement" style="height: 14px;">25</div><div class="cm-gutterElement" style="height: 14px;">26</div><div class="cm-gutterElement" style="height: 14px;">27</div><div class="cm-gutterElement" style="height: 14px;">28</div><div class="cm-gutterElement" style="height: 14px;">29</div><div class="cm-gutterElement" style="height: 14px;">30</div><div class="cm-gutterElement" style="height: 14px;">31</div><div class="cm-gutterElement" style="height: 14px;">32</div><div class="cm-gutterElement" style="height: 14px;">33</div><div class="cm-gutterElement" style="height: 14px;">34</div><div class="cm-gutterElement" style="height: 14px;">35</div><div class="cm-gutterElement" style="height: 14px;">36</div><div class="cm-gutterElement" style="height: 14px;">37</div><div class="cm-gutterElement" style="height: 14px;">38</div><div class="cm-gutterElement" style="height: 14px;">39</div><div class="cm-gutterElement" style="height: 14px;">40</div><div class="cm-gutterElement" style="height: 14px;">41</div><div class="cm-gutterElement" style="height: 14px;">42</div><div class="cm-gutterElement" style="height: 14px;">43</div><div class="cm-gutterElement" style="height: 14px;">44</div><div class="cm-gutterElement" style="height: 14px;">45</div><div class="cm-gutterElement" style="height: 14px;">46</div><div class="cm-gutterElement" style="height: 14px;">47</div><div class="cm-gutterElement" style="height: 14px;">48</div><div class="cm-gutterElement" style="height: 14px;">49</div><div class="cm-gutterElement" style="height: 14px;">50</div><div class="cm-gutterElement" style="height: 14px;">51</div><div class="cm-gutterElement" style="height: 14px;">52</div><div class="cm-gutterElement" style="height: 14px;">53</div><div class="cm-gutterElement" style="height: 14px;">54</div><div class="cm-gutterElement" style="height: 14px;">55</div><div class="cm-gutterElement" style="height: 14px;">56</div><div class="cm-gutterElement" style="height: 14px;">57</div><div class="cm-gutterElement" style="height: 14px;">58</div><div class="cm-gutterElement" style="height: 14px;">59</div><div class="cm-gutterElement" style="height: 14px;">60</div><div class="cm-gutterElement" style="height: 14px;">61</div><div class="cm-gutterElement" style="height: 14px;">62</div><div class="cm-gutterElement" style="height: 14px;">63</div><div class="cm-gutterElement" style="height: 14px;">64</div><div class="cm-gutterElement" style="height: 14px;">65</div><div class="cm-gutterElement" style="height: 14px;">66</div><div class="cm-gutterElement" style="height: 14px;">67</div><div class="cm-gutterElement" style="height: 14px;">68</div><div class="cm-gutterElement" style="height: 14px;">69</div><div class="cm-gutterElement" style="height: 14px;">70</div><div class="cm-gutterElement" style="height: 14px;">71</div><div class="cm-gutterElement" style="height: 14px;">72</div><div class="cm-gutterElement" style="height: 14px;">73</div><div class="cm-gutterElement" style="height: 14px;">74</div><div class="cm-gutterElement" style="height: 14px;">75</div><div class="cm-gutterElement" style="height: 14px;">76</div><div class="cm-gutterElement" style="height: 14px;">77</div><div class="cm-gutterElement" style="height: 14px;">78</div><div class="cm-gutterElement" style="height: 14px;">79</div><div class="cm-gutterElement" style="height: 14px;">80</div><div class="cm-gutterElement" style="height: 14px;">81</div><div class="cm-gutterElement" style="height: 14px;">82</div><div class="cm-gutterElement" style="height: 14px;">83</div><div class="cm-gutterElement" style="height: 14px;">84</div><div class="cm-gutterElement" style="height: 14px;">85</div><div class="cm-gutterElement" style="height: 14px;">86</div><div class="cm-gutterElement" style="height: 14px;">87</div><div class="cm-gutterElement" style="height: 14px;">88</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px;"></div><div class="cm-gutterElement" style="height: 14px; margin-top: 210px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 154px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 112px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ17">from</span> <span class="ͼ19">prompt_toolkit</span> <span class="ͼ18">import</span> <span class="ͼ19">PromptSession</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">agent</span> <span class="ͼ18">import</span> <span class="ͼ19">agent</span><span class="ͼ1e">,</span> <span class="ͼ19">MODEL_NAME</span><span class="ͼ1e">,</span> <span class="ͼ19">api_call_log</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">ui</span><span class="ͼ1e">.</span><span class="ͼ19">commands</span> <span class="ͼ18">import</span> <span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">COMMANDS</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">SessionState</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">console</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_agent_steps</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_divider</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_welcome_banner</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># PromptSession 比内置 input() 好用：支持左右移动光标编辑，还会记住本次运行的输入历史，上下方向键可以翻</span></div><div class="cm-line"><span class="ͼ19">prompt_session</span> <span class="ͼ1e">=</span> <span class="ͼ1c">PromptSession</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">read_user_input</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    打印上横线并读一行用户输入；回车后再补一条下横线，让输入在滚动历史里保持上下边界。返回 None 表示用户希望退出（Ctrl-C / Ctrl-D）。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ1c">print_divider</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">try</span>:</div><div class="cm-line"> <span class="ͼ19">user_input</span> <span class="ͼ1e">=</span> <span class="ͼ19">prompt_session</span><span class="ͼ1e">.</span><span class="ͼ1c">prompt</span><span class="ͼ1e">(</span><span class="ͼ1g">"❯ "</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">strip</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">except</span> <span class="ͼ1e">(</span><span class="ͼ19">EOFError</span><span class="ͼ1e">,</span> <span class="ͼ19">KeyboardInterrupt</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ17">None</span></div><div class="cm-line"> <span class="ͼ1c">print_divider</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">user_input</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">handle_command</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span><span class="ͼ1e">,</span> <span class="ͼ19">state</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    处理以 / 开头的命令。</span></div><div class="cm-line"><span class="ͼ1g">    返回 'pass'：不是命令，主循环继续往下走交给 Agent；</span></div><div class="cm-line"><span class="ͼ1g">    返回 'continue'：命令已处理，主循环跳到下一轮；</span></div><div class="cm-line"><span class="ͼ1g">    返回 'break'：命令要求退出主循环。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">user_input</span><span class="ͼ1e">.</span><span class="ͼ1c">startswith</span><span class="ͼ1e">(</span><span class="ͼ1g">"/"</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1g">"pass"</span></div><div class="cm-line"> <span class="ͼ19">cmd_name</span> <span class="ͼ1e">=</span> <span class="ͼ19">user_input</span><span class="ͼ1e">[</span><span class="ͼ1d">1</span>:<span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ1c">split</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">command</span> <span class="ͼ1e">=</span> <span class="ͼ19">COMMANDS</span><span class="ͼ1e">.</span><span class="ͼ1c">get</span><span class="ͼ1e">(</span><span class="ͼ19">cmd_name</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">command</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ19">console</span><span class="ͼ1e">.</span><span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"未知命令：/</span><span class="ͼ1e">{</span><span class="ͼ19">cmd_name</span><span class="ͼ1e">}</span><span class="ͼ1g">，输入 /help 查看可用命令</span><span class="ͼ1e">\n</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1g">"continue"</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1g">"continue"</span> <span class="ͼ18">if</span> <span class="ͼ19">command</span><span class="ͼ1e">.</span><span class="ͼ1c">handler</span><span class="ͼ1e">(</span><span class="ͼ19">state</span><span class="ͼ1e">)</span> <span class="ͼ18">else</span> <span class="ͼ1g">"break"</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">apply_result</span><span class="ͼ1e">(</span><span class="ͼ19">state</span><span class="ͼ1e">,</span> <span class="ͼ19">result</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    跑完一轮 Agent 后，把结果同步到 SessionState 并显示新增的中间过程。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">history</span> <span class="ͼ1e">=</span> <span class="ͼ19">result</span><span class="ͼ1e">.</span><span class="ͼ1c">all_messages</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">usage</span> <span class="ͼ1e">=</span> <span class="ͼ19">result</span><span class="ͼ1e">.</span><span class="ͼ1c">usage</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">input_tokens</span> <span class="ͼ1e">+=</span> <span class="ͼ19">usage</span><span class="ͼ1e">.</span><span class="ͼ19">input_tokens</span></div><div class="cm-line"> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">output_tokens</span> <span class="ͼ1e">+=</span> <span class="ͼ19">usage</span><span class="ͼ1e">.</span><span class="ͼ19">output_tokens</span></div><div class="cm-line"> <span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">last_api_calls</span> <span class="ͼ1e">=</span> <span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">api_call_log</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1l"># result.new_messages() 直接拿到这一轮新增的 message，不需要手动算偏移</span></div><div class="cm-line"> <span class="ͼ1c">print_agent_steps</span><span class="ͼ1e">(</span><span class="ͼ19">result</span><span class="ͼ1e">.</span><span class="ͼ1c">new_messages</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">main</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">state</span> <span class="ͼ1e">=</span> <span class="ͼ1c">SessionState</span><span class="ͼ1e">(</span><span class="ͼ19">model_name</span><span class="ͼ1e">=</span><span class="ͼ19">MODEL_NAME</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print_welcome_banner</span><span class="ͼ1e">(</span><span class="ͼ1g">"Coding Agent"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ18">while</span> <span class="ͼ17">True</span>:</div><div class="cm-line"> <span class="ͼ1l"># 读用户输入</span></div><div class="cm-line"> <span class="ͼ19">user_input</span> <span class="ͼ1e">=</span> <span class="ͼ1c">read_user_input</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">user_input</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ18">break</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">user_input</span>:</div><div class="cm-line"> <span class="ͼ18">continue</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 处理 / 开头的命令</span></div><div class="cm-line"> <span class="ͼ19">action</span> <span class="ͼ1e">=</span> <span class="ͼ1c">handle_command</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span><span class="ͼ1e">,</span> <span class="ͼ19">state</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">action</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"break"</span>:</div><div class="cm-line"> <span class="ͼ18">break</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">action</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"continue"</span>:</div><div class="cm-line"> <span class="ͼ18">continue</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 核心 Agent 循环：清空收集 buffer，跑一轮，把结果应用到 state</span></div><div class="cm-line"> <span class="ͼ19">api_call_log</span><span class="ͼ1e">.</span><span class="ͼ1c">clear</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">result</span> <span class="ͼ1e">=</span> <span class="ͼ19">agent</span><span class="ͼ1e">.</span><span class="ͼ1c">run_sync</span><span class="ͼ1e">(</span><span class="ͼ19">user_input</span><span class="ͼ1e">,</span> <span class="ͼ19">message_history</span><span class="ͼ1e">=</span><span class="ͼ19">state</span><span class="ͼ1e">.</span><span class="ͼ19">history</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">apply_result</span><span class="ͼ1e">(</span><span class="ͼ19">state</span><span class="ͼ1e">,</span> <span class="ͼ19">result</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">if</span> <span class="ͼ19">__name__</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"__main__"</span>:</div><div class="cm-line"> <span class="ͼ1c">main</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 40.1719px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

把 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 配置好就能启动：

```
pip install rich prompt-toolkit
export API_KEY="你的 DeepSeek API Key"
python main.py
```

下面是让 Agent 写个斐波那契算法并测试的效果：

主循环每跑完一轮，会把这一轮 Agent 新增的中间过程按顺序打出来。你能看到 `thinking`（推理模型的思考过程）、`assistant`（模型的自然语言）、`tool_call`（请求调用工具）、`tool_return`（工具返回值）交替出现，而不是只看到最后那句总结。

`/status` 和 `/api-detail` 的输出：

注意看 `/api-detail` 的输出，我只敲了一句话，SDK 却替我发了 3 次请求，后面会分析这 3 次请求分别在干什么。

`/new` 清空会话后的效果：

整个项目按职责拆成三块：

```
coding-agent-cli/
├── agent/
│   ├── __init__.py    # 对外只暴露 agent 实例和几个供命令使用的对象
│   ├── core.py        # 把 model / instructions / tools / hooks 拼成 Agent
│   ├── tools.py       # 三个工具：读文件、写文件、跑命令
│   └── hooks.py       # 抓每次 model API 调用的元数据
├── ui/
│   ├── render.py      # 终端渲染原语：Console + print_step
│   └── commands.py    # 命令实现 + 会话状态
└── main.py            # 入口：主循环 + 命令路由
```

`agent/` 目录把上一篇写的那个 Agent 拆成了几个文件，但对外只暴露一个配置好的 `agent` 实例。`ui/` 目录则收着终端交互那一层：`render.py` 管终端渲染，`commands.py` 管斜杠命令和会话状态。

其余的 `main.py` 和 `commands.py` 不关心 Agent 内部怎么拼，直接调用 `agent.run_sync()`。

整个 Coding Agent 真正干活的核心就是 `tools.py` 里的三个工具：读文件、写文件、跑 shell 命令。Agent 之所以能帮你写代码、改 bug，靠的全是这三个工具。

目前这些工具的实现还是相当简陋的，`read_file` 直接 `open()` 读，`write_file` 直接覆盖写，`run_command` 就是 `subprocess.run()` 直接执行命令，没有任何路径检查、权限确认、异常处理等机制。

后面的章节会围绕这三个工具反复打磨：给写入工具加上权限检查、给读取工具优化 token 消耗、把 `run_command` 换成更安全的执行方式，等等。

## 命令路由和会话状态

目前的代码主要只有两件事：

第一是**命令路由**。`main.py` 的主循环拿到用户输入后，：斜杠命令由程序自己解释执行，其余输入才发送给模型处理。

第二是**会话状态**。命令要能读写对话历史、累计 token 这些跨轮次的数据，所以我们用一个  把它们集中起来，主循环把它传给每个命令处理函数。

`/status` 读它、`/new` 清空它、`/api-detail` 从它里面取最近一轮的调用记录，全靠这一个对象来共享会话状态。

命令本身则用一个 ，key 是命令名，value 是命令的元信息（名字、描述、处理函数）：

```
COMMANDS = {
    "new":    Command("new", "开启新会话", cmd_new),
    "status": Command("status", "显示当前会话状态", cmd_status),
    # ... 其余命令同理
}
```

后面每加一个斜杠命令，本质上都是往这个注册表里多加一个 key、往 `SessionState` 里多加几个字段，主循环一行都不用动。

## 五个命令的实现

`/exit`、`/help`、`/new`、`/status` 这四个命令实现上都很朴素，无非是读写 `SessionState` 再打印几行字。挑两个值得一提的点。

`/help` 不用手动维护命令列表，它直接遍历 `COMMANDS` 注册表，把每个命令的名字和描述打出来。以后每加一个命令，`/help` 的输出都会自动更新。

`/new` 可以把当前会话上下文清空，token 计数和 API 记录归零。

但 Agent 的 `instructions`（也就是 System Prompt）和工具定义都存储 `agent` 对象上，每次都会随请求自动发出去，所以清空上下文后，Agent 依然认得那三个工具、依然知道自己是编程助手，只是不记得之前的对话内容。

`/api-detail` 比前四个复杂一些。要理解它在做什么，先要知道模型的回复结构。

模型的一次回复不是一整块文本，而是由多个 **part** 组成的。原始的 LLM API response 里，思考过程、自然语言回复、工具调用分散在 `reasoning_content`、`content`、`tool_calls` 等不同字段里。

Pydantic AI SDK 会把这些字段统一规整成一个 `parts` 列表，每个 part 用 `part_kind` 标识类型。

例如，模型收到「写一个斐波那契脚本」后，SDK 拿到的 `ModelResponse` 对象大致是这样的：

```
ModelResponse(
    parts=[
        ThinkingPart(content="用户要求写一个 Python 脚本..."),
        TextPart(content="好的，我先创建这个脚本。"),
        ToolCallPart(tool_name="write_file", args={"path": "/tmp/fib.py", ...}),
    ],
    finish_reason="tool_call",
    usage=RequestUsage(input_tokens=471, output_tokens=250),
)
```

`thinking` 是推理模型的思考过程，`text` 是模型的自然语言回复，`tool-call` 是模型请求调用某个工具。

一次回复里经常同时包含好几种 part，模型先思考、再说一句话、再请求调工具，这些内容会统一放在 `parts` 列表里。

`/api-detail` 要做的就是把这个循环里每一次请求和回复的细节展示出来：

发了几条消息、回复包含哪些 parts、`finish_reason` 是什么、消耗了多少 token。这些数据藏在 SDK 内部，`result` 对象不会直接给你，需要靠 Hooks 机制去拿。

实现上靠 ，往同一个全局列表 `api_call_log` 里追加记录。

`before_model_request` 在每次调模型前记录模型名、这次发了几条消息、带了哪些工具、最后一个 part 是什么（也就是输出里 `last_message` 那行）。

`after_model_request` 则在模型返回后记录结束原因和 token 用量：

```
@hooks.on.before_model_request
async def _record_request(ctx, request_context):
    # 调模型前记一笔：模型名、消息条数、带的工具、最后一个 part
    api_call_log.append(ApiCall(...))
    return request_context  # 把（可能被改过的）请求原样传回管线

@hooks.on.after_model_request
async def _record_response(ctx, request_context, response):
    # 记录结束原因、token 用量
    api_call_log[-1].finish_reason = str(response.finish_reason)
    return response
```

看一下前面斐波那契任务触发的 `/api-detail` 输出：

3 次请求连起来就是一个完整的 Agent 循环，逐个来看：

**Call #1**：请求里只有 1 条消息，就是用户输入的那句话。

模型回复的 `parts` 是 `thinking, text, tool-call`——先思考怎么做，再说「好的，我先创建这个脚本」，最后发起 `write_file` 工具调用写入脚本。

`finish_reason` 是 `tool_call`，SDK 看到这个就知道还没完，执行工具后会自动把结果加入上下文，继续调用 LLM 接口。

**Call #2**：第二次向模型接口发起请求，消息涨到 3 条（用户输入 + 模型第一次回复 + 工具返回结果）。

模型看到文件写好了，又回了 `thinking, text, tool-call`，这次准备调的是 `run_command` 去跑测试。`finish_reason` 还是 `tool_call`，SDK 调用工具获取测试结果，然后继续循环。

**Call #3**：第三次向模型接口发起请求，消息涨到 5 条，因为追加了模型回复和工具调用结果。

模型看到运行结果是 55，确认正确，这次只回了 `thinking, text`，没有工具调用了。`finish_reason` 变成 `stop`，循环结束。

`messages` 条数在涨（1 -> 3 -> 5），每次工具调用和返回都会被追加到上下文里。token 用量也跟着增长，这正是 Agent 烧 token 的原因：一次任务意味着好几次模型调用，每次都要把越来越长的上下文重新发一遍。

## 终端交互和渲染

最后说说终端交互的实现。看前面的运行效果，thinking 是暗色、assistant 是绿色、tool_call 是黄色，每轮输入上下还有横线框着。终端默认可没这些效果，它们靠两个专门的库实现。

彩色输出用的是 [rich](https://github.com/Textualize/rich)。在字符串里写类似 HTML 标签的 markup，`console.print` 就会渲染出对应的颜色；画横线用它的 `Rule`，宽度自适应终端：

```
from rich.console import Console
from rich.rule import Rule

console = Console()

# [green]...[/] 标记的文本会显示成绿色
console.print(f"[green]assistant[/]   | {content}")
# 画一条横线，输入框的上下边界就是它
console.print(Rule(style="grey50"))
```

`commands.py` 里那些 `thinking`、`tool_call` 行的配色，全是这么一行 markup 的事。

rich 还能直接渲染 Markdown。模型的回复天然是 Markdown 格式，当纯文本打出来就是满屏的 `**` 和 `-`，所以 assistant 的回复用 `Markdown` 整块渲染，列表变成圆点、代码块带语法高亮和底色：

```
from rich.markdown import Markdown

# 模型的回复天然是 Markdown 格式，整块渲染
console.print(Markdown(content))
```

输入框用的是 [prompt_toolkit](https://python-prompt-toolkit.readthedocs.io/)。读用户输入最自然的想法是用内置的 `input()`，但它有个问题：打错字按左方向键想回去改，屏幕上蹦出来的是 `^[[D` 这样的乱码。

因为终端把方向键编码成了转义序列，`input()` 不认识这些序列，把它们当普通字符塞进了输入里。我实际测了一下，输入 `ab`、按两次左方向键、再输入 `c`，`input()` 读到的是：

```
'ab\x1b[D\x1b[Dc'
```

转义字节原封不动混在里面，这样的输入发给模型就乱套了。

prompt_toolkit 是纯 Python 的交互式命令行库，IPython 的交互界面就是用它实现的。我们这里只需用 `PromptSession` 替代 `input()`：

```
from prompt_toolkit import PromptSession

# 全局只创建一个 session，它会记住本次运行的输入历史
prompt_session = PromptSession()

def read_user_input():
    print_divider()
    user_input = prompt_session.prompt("❯ ").strip()
    print_divider()
    return user_input
```

换上之后方向键正常工作，而且 `PromptSession` 会记住本次运行输入过的每一句话，按上下方向键就能翻历史，跟在 shell 里翻命令历史一样，手感很好。

这两个库的能力远不止这些，rich 能渲染表格、进度条，prompt_toolkit 支持自动补全、多行编辑等等。

Claude Code 那些花哨的终端界面，本质上就是这类终端 UI 库堆出来的，我们现在先实现最常用的，之后遇到具体需求再实现。

## 最后总结

这篇比较简单，没引入新的 AI 概念，全是工程改造：把单一的 `input -> agent -> output` 循环改成了「命令路由 + Agent 调用」的双路结构，用 `SessionState` 集中管理会话状态，用注册表挂载命令。

在之后的开发中，每加一个功能，都是往这个骨架上添枝加叶。

不过你可能已经注意到了，现在的交互体验还有点粗糙：`run_sync()` 要等整个 Agent 循环跑完才把所有中间步骤一次性打出来，等待的时候终端是没有任何反馈的。

真正的 CLI 工具（比如 Claude Code）是实时显示的，模型一边思考你就能看到 thinking，工具一调用你就能看到调了什么、返回了什么。

下一篇我们就来解决这个问题，把 Agent 循环里面的每一轮都实时显示出来，而不是等 Agent 循环结束后才一次性显示。
