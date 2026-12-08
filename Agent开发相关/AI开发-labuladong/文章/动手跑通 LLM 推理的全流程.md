> 原文：[https://labuladong.online/zh/ai-coding/llm/inference-process/](https://labuladong.online/zh/ai-coding/llm/inference-process/)

# 动手跑通 LLM 推理的全流程

[看懂 Hugging Face 和模型文件](https://labuladong.online/zh/ai-coding/basics/hugging-face-model-files/) 介绍过，一个大模型仓库里最重要的是三类文件：配置、权重和 tokenizer。可是这些文件都只是磁盘上的数据，`model.safetensors` 自己不会回答问题，双击 `config.json` 也启动不了神经网络。

必须有一段程序读取配置、搭建网络、把权重填进去，再把用户的文字转换成张量，模型才能真正开始计算。

我们之前用 Ollama 运行模型时，这些步骤都被一条命令包起来了。这次不启动 Ollama 服务，也不调用远程 API，直接在 Python 进程里加载同一个小模型，亲眼看看一句问题经历了哪些转换：

<svg aria-roledescription="flowchart-v2" class="flowchart" id="mermaid-1-1791623299581" role="graphics-document document" style="max-width: 276px;" viewbox="0 0 276 678" width="100%" xmlns="http://www.w3.org/2000/svg"><g><marker class="marker flowchart-v2" id="mermaid-1-1791623299581_flowchart-v2-pointEnd" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 0 L 10 5 L 0 10 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791623299581_flowchart-v2-pointStart" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="4.5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 5 L 10 10 L 10 0 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791623299581_flowchart-v2-circleEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="11" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker flowchart-v2" id="mermaid-1-1791623299581_flowchart-v2-circleStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791623299581_flowchart-v2-crossEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="12" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791623299581_flowchart-v2-crossStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M138,86L138,90.167C138,94.333,138,102.667,138,110.333C138,118,138,125,138,128.5L138,132" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM4LCJ5Ijo4Nn0seyJ4IjoxMzgsInkiOjExMX0seyJ4IjoxMzgsInkiOjEzNn1d" id="L_A_B_0" marker-end="url(#mermaid-1-1791623299581_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M138,238L138,242.167C138,246.333,138,254.667,138,262.333C138,270,138,277,138,280.5L138,284" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTM4LCJ5IjoyMzh9LHsieCI6MTM4LCJ5IjoyNjN9LHsieCI6MTM4LCJ5IjoyODh9XQ==" id="L_B_C_0" marker-end="url(#mermaid-1-1791623299581_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M115.977,390L113.314,396.167C110.652,402.333,105.326,414.667,105.984,426.427C106.642,438.187,113.284,449.374,116.605,454.967L119.927,460.561" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTE1Ljk3NzI3MjcyNzI3MjcyLCJ5IjozOTB9LHsieCI6MTAwLCJ5Ijo0Mjd9LHsieCI6MTIxLjk2ODc1LCJ5Ijo0NjR9XQ==" id="L_C_D_0" marker-end="url(#mermaid-1-1791623299581_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M154.031,464L157.693,457.833C161.354,451.667,168.677,439.333,169.94,427.612C171.203,415.891,166.406,404.781,164.007,399.227L161.608,393.672" data-edge="true" data-et="edge" data-id="L_D_C_0" data-points="W3sieCI6MTU0LjAzMTI1LCJ5Ijo0NjR9LHsieCI6MTc2LCJ5Ijo0Mjd9LHsieCI6MTYwLjAyMjcyNzI3MjcyNzI4LCJ5IjozOTB9XQ==" id="L_D_C_0" marker-end="url(#mermaid-1-1791623299581_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M138,518L138,524.167C138,530.333,138,542.667,138,554.333C138,566,138,577,138,582.5L138,588" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6MTM4LCJ5Ijo1MTh9LHsieCI6MTM4LCJ5Ijo1NTV9LHsieCI6MTM4LCJ5Ijo1OTJ9XQ==" id="L_D_E_0" marker-end="url(#mermaid-1-1791623299581_flowchart-v2-pointEnd)" style=";"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(175.30356, 428.17295)"><g class="label" data-id="L_D_C_0" transform="translate(-56, -12)"><foreignobject height="24" width="112"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>追加到输入末尾</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(138, 555)"><g class="label" data-id="L_D_E_0" transform="translate(-56.8046875, -12)"><foreignobject height="24" width="113.609375"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>遇到结束 Token</p></span></div></foreignobject></g></g></g><g class="nodes"><g class="node default" id="flowchart-A-0" transform="translate(138, 47)"><rect class="basic label-container" height="78" style="" width="238.859375" x="-119.4296875" y="-39"></rect><g class="label" style="" transform="translate(-89.4296875, -24)"><rect></rect><foreignobject height="48" width="178.859375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>加载模型<br/>配置 + 权重 + Tokenizer</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-B-1" transform="translate(138, 187)"><rect class="basic label-container" height="102" style="" width="260" x="-130" y="-51"></rect><g class="label" style="" transform="translate(-100, -36)"><rect></rect><foreignobject height="72" width="200"><div style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>准备输入<br/>messages → 对话模板 → Token ID</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-C-2" transform="translate(138, 339)"><rect class="basic label-container" height="102" style="" width="260" x="-130" y="-51"></rect><g class="label" style="" transform="translate(-100, -36)"><rect></rect><foreignobject height="72" width="200"><div style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>神经网络计算<br/>Embedding → Transformer → Logits</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-D-3" transform="translate(138, 491)"><rect class="basic label-container" height="54" style="" width="189.609375" x="-94.8046875" y="-27"></rect><g class="label" style="" transform="translate(-64.8046875, -12)"><rect></rect><foreignobject height="24" width="129.609375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>选出下一个 Token</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-E-4" transform="translate(138, 631)"><rect class="basic label-container" height="78" style="" width="211.546875" x="-105.7734375" y="-39"></rect><g class="label" style="" transform="translate(-75.7734375, -24)"><rect></rect><foreignobject height="48" width="151.546875"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>整理回答<br/>Thinking + 正式回答</p></span></div></foreignobject></g></g></g></g></g></svg>

这样跑一遍，前面几篇讲的 token、上下文、注意力，在代码里都能看到它们具体长什么样。就连平时调 API 返回的那份 OpenAI 格式 JSON，也是推理程序在最后一步自己拼出来的。

正式运行代码之前，先分清三个长得很像的名字。

**Transformer** 是一种神经网络架构，它最有代表性的设计就是 **Attention（注意力机制）**。[LLM 是怎么预测下一个 token 的](https://labuladong.online/zh/ai-coding/basics/llm-token-prediction/) 讲过的多头注意力和 Q/K/V，就是 Transformer 的核心结构。

目前大部分 LLM，包括本文使用的 Qwen3，都采用 Transformer 架构，也大多可以用 Hugging Face 的 [transformers](https://huggingface.co/docs/transformers/main/index) Python 库加载权重并运行。

transformers 库负责按模型结构加载权重并组织生成流程，真正执行矩阵乘法、张量计算的是 PyTorch 库，一个常用的 Python 科学计算库。

## 先跑起来看看

<div class="my-6" data-playground-id="llm-runtime" data-project-container="true" data-project-slug="llm-inference-process"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="大模型推理流程实测">大模型推理流程实测</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="predict_next_token.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="predict_next_token.py">predict_next_token.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ2c ͼ16 ͼ27 ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 1498px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 14px;">2</div><div class="cm-gutterElement" style="height: 14px;">3</div><div class="cm-gutterElement" style="height: 14px;">4</div><div class="cm-gutterElement" style="height: 14px;">5</div><div class="cm-gutterElement" style="height: 14px;">6</div><div class="cm-gutterElement" style="height: 14px;">7</div><div class="cm-gutterElement" style="height: 14px;">8</div><div class="cm-gutterElement" style="height: 14px;">9</div><div class="cm-gutterElement" style="height: 14px;">10</div><div class="cm-gutterElement" style="height: 14px;">11</div><div class="cm-gutterElement" style="height: 14px;">12</div><div class="cm-gutterElement" style="height: 14px;">13</div><div class="cm-gutterElement" style="height: 14px;">14</div><div class="cm-gutterElement" style="height: 14px;">15</div><div class="cm-gutterElement" style="height: 14px;">16</div><div class="cm-gutterElement" style="height: 14px;">17</div><div class="cm-gutterElement" style="height: 14px;">18</div><div class="cm-gutterElement" style="height: 14px;">19</div><div class="cm-gutterElement" style="height: 14px;">20</div><div class="cm-gutterElement" style="height: 14px;">21</div><div class="cm-gutterElement" style="height: 14px;">22</div><div class="cm-gutterElement" style="height: 14px;">23</div><div class="cm-gutterElement" style="height: 14px;">24</div><div class="cm-gutterElement" style="height: 14px;">25</div><div class="cm-gutterElement" style="height: 14px;">26</div><div class="cm-gutterElement" style="height: 14px;">27</div><div class="cm-gutterElement" style="height: 14px;">28</div><div class="cm-gutterElement" style="height: 14px;">29</div><div class="cm-gutterElement" style="height: 14px;">30</div><div class="cm-gutterElement" style="height: 14px;">31</div><div class="cm-gutterElement" style="height: 14px;">32</div><div class="cm-gutterElement" style="height: 14px;">33</div><div class="cm-gutterElement" style="height: 14px;">34</div><div class="cm-gutterElement" style="height: 14px;">35</div><div class="cm-gutterElement" style="height: 14px;">36</div><div class="cm-gutterElement" style="height: 14px;">37</div><div class="cm-gutterElement" style="height: 14px;">38</div><div class="cm-gutterElement" style="height: 14px;">39</div><div class="cm-gutterElement" style="height: 14px;">40</div><div class="cm-gutterElement" style="height: 14px;">41</div><div class="cm-gutterElement" style="height: 14px;">42</div><div class="cm-gutterElement" style="height: 14px;">43</div><div class="cm-gutterElement" style="height: 14px;">44</div><div class="cm-gutterElement" style="height: 14px;">45</div><div class="cm-gutterElement" style="height: 14px;">46</div><div class="cm-gutterElement" style="height: 14px;">47</div><div class="cm-gutterElement" style="height: 14px;">48</div><div class="cm-gutterElement" style="height: 14px;">49</div><div class="cm-gutterElement" style="height: 14px;">50</div><div class="cm-gutterElement" style="height: 14px;">51</div><div class="cm-gutterElement" style="height: 14px;">52</div><div class="cm-gutterElement" style="height: 14px;">53</div><div class="cm-gutterElement" style="height: 14px;">54</div><div class="cm-gutterElement" style="height: 14px;">55</div><div class="cm-gutterElement" style="height: 14px;">56</div><div class="cm-gutterElement" style="height: 14px;">57</div><div class="cm-gutterElement" style="height: 14px;">58</div><div class="cm-gutterElement" style="height: 14px;">59</div><div class="cm-gutterElement" style="height: 14px;">60</div><div class="cm-gutterElement" style="height: 14px;">61</div><div class="cm-gutterElement" style="height: 14px;">62</div><div class="cm-gutterElement" style="height: 14px;">63</div><div class="cm-gutterElement" style="height: 14px;">64</div><div class="cm-gutterElement" style="height: 14px;">65</div><div class="cm-gutterElement" style="height: 14px;">66</div><div class="cm-gutterElement" style="height: 14px;">67</div><div class="cm-gutterElement" style="height: 14px;">68</div><div class="cm-gutterElement" style="height: 14px;">69</div><div class="cm-gutterElement" style="height: 14px;">70</div><div class="cm-gutterElement" style="height: 14px;">71</div><div class="cm-gutterElement" style="height: 14px;">72</div><div class="cm-gutterElement" style="height: 14px;">73</div><div class="cm-gutterElement" style="height: 14px;">74</div><div class="cm-gutterElement" style="height: 14px;">75</div><div class="cm-gutterElement" style="height: 14px;">76</div><div class="cm-gutterElement" style="height: 14px;">77</div><div class="cm-gutterElement" style="height: 14px;">78</div><div class="cm-gutterElement" style="height: 14px;">79</div><div class="cm-gutterElement" style="height: 14px;">80</div><div class="cm-gutterElement" style="height: 14px;">81</div><div class="cm-gutterElement" style="height: 14px;">82</div><div class="cm-gutterElement" style="height: 14px;">83</div><div class="cm-gutterElement" style="height: 14px;">84</div><div class="cm-gutterElement" style="height: 14px;">85</div><div class="cm-gutterElement" style="height: 14px;">86</div><div class="cm-gutterElement" style="height: 14px;">87</div><div class="cm-gutterElement" style="height: 14px;">88</div><div class="cm-gutterElement" style="height: 14px;">89</div><div class="cm-gutterElement" style="height: 14px;">90</div><div class="cm-gutterElement" style="height: 14px;">91</div><div class="cm-gutterElement" style="height: 14px;">92</div><div class="cm-gutterElement" style="height: 14px;">93</div><div class="cm-gutterElement" style="height: 14px;">94</div><div class="cm-gutterElement" style="height: 14px;">95</div><div class="cm-gutterElement" style="height: 14px;">96</div><div class="cm-gutterElement" style="height: 14px;">97</div><div class="cm-gutterElement" style="height: 14px;">98</div><div class="cm-gutterElement" style="height: 14px;">99</div><div class="cm-gutterElement" style="height: 14px;">100</div><div class="cm-gutterElement" style="height: 14px;">101</div><div class="cm-gutterElement" style="height: 14px;">102</div><div class="cm-gutterElement" style="height: 14px;">103</div><div class="cm-gutterElement" style="height: 14px;">104</div><div class="cm-gutterElement" style="height: 14px;">105</div><div class="cm-gutterElement" style="height: 14px;">106</div><div class="cm-gutterElement" style="height: 14px;">107</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;"></div><div class="cm-gutterElement" style="height: 14px; margin-top: 98px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 266px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 224px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 112px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 210px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ18">import</span> <span class="ͼ19">json</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">torch</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">model_setup</span> <span class="ͼ18">import</span> <span class="ͼ19">load_model</span><span class="ͼ1e">,</span> <span class="ͼ19">parse_question</span><span class="ͼ1e">,</span> <span class="ͼ19">prepare_input</span><span class="ͼ1e">,</span> <span class="ͼ19">print_section</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 打印模型层数、维度和注意力头等关键结构</span></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">inspect_model</span><span class="ͼ1e">(</span><span class="ͼ19">config</span><span class="ͼ1e">,</span> <span class="ͼ19">model</span><span class="ͼ1e">,</span> <span class="ͼ19">device</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">total_parameters</span> <span class="ͼ1e">=</span> <span class="ͼ1c">sum</span><span class="ͼ1e">(</span><span class="ͼ19">parameter</span><span class="ͼ1e">.</span><span class="ͼ1c">numel</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> <span class="ͼ18">for</span> <span class="ͼ19">parameter</span> <span class="ͼ17">in</span> <span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ1c">parameters</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"MODEL"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">json</span><span class="ͼ1e">.</span><span class="ͼ1c">dumps</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ1e">{</span></div><div class="cm-line"> <span class="ͼ1g">"model_class"</span>: <span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ19">__class__</span><span class="ͼ1e">.</span><span class="ͼ19">__name__</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"device"</span>: <span class="ͼ19">device</span><span class="ͼ1e">.</span><span class="ͼ19">type</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"weight_dtype"</span>: <span class="ͼ1c">str</span><span class="ͼ1e">(</span><span class="ͼ1c">next</span><span class="ͼ1e">(</span><span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ1c">parameters</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ19">dtype</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"total_parameters"</span>: <span class="ͼ19">total_parameters</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"vocab_size"</span>: <span class="ͼ19">config</span><span class="ͼ1e">.</span><span class="ͼ19">vocab_size</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"hidden_size"</span>: <span class="ͼ19">config</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_size</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"num_hidden_layers"</span>: <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ19">base_model</span><span class="ͼ1e">.</span><span class="ͼ19">layers</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"num_attention_heads"</span>: <span class="ͼ19">config</span><span class="ͼ1e">.</span><span class="ͼ19">num_attention_heads</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">}</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">indent</span><span class="ͼ1e">=</span><span class="ͼ1d">2</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># 打印第 0 层 Transformer 的真实结构</span></div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"LAYER 0"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ19">base_model</span><span class="ͼ1e">.</span><span class="ͼ19">layers</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">]</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 打印对话模板生成的文本，以及 Tokenizer 转换出的 token ID</span></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">inspect_input</span><span class="ͼ1e">(</span><span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span> <span class="ͼ19">prompt</span><span class="ͼ1e">,</span> <span class="ͼ19">inputs</span><span class="ͼ1e">,</span> <span class="ͼ19">enable_thinking</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"CHAT TEMPLATE"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"enable_thinking = </span><span class="ͼ1e">{</span><span class="ͼ19">enable_thinking</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ19">prompt</span><span class="ͼ1e">.</span><span class="ͼ1c">replace</span><span class="ͼ1e">(</span><span class="ͼ1g">"</span><span class="ͼ1e">\n</span><span class="ͼ1g">"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"</span><span class="ͼ1e">\\</span><span class="ͼ1g">n</span><span class="ͼ1e">\n</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"TOKENS"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">input_ids</span> <span class="ͼ1e">=</span> <span class="ͼ19">inputs</span><span class="ͼ1e">[</span><span class="ͼ1g">"input_ids"</span><span class="ͼ1e">]</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">index</span><span class="ͼ1e">,</span> <span class="ͼ19">token_id</span> <span class="ͼ17">in</span> <span class="ͼ1c">enumerate</span><span class="ͼ1e">(</span><span class="ͼ19">input_ids</span><span class="ͼ1e">.</span><span class="ͼ1c">tolist</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">piece</span> <span class="ͼ1e">=</span> <span class="ͼ19">tokenizer</span><span class="ͼ1e">.</span><span class="ͼ1c">decode</span><span class="ͼ1e">(</span><span class="ͼ1e">[</span><span class="ͼ19">token_id</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span> <span class="ͼ19">skip_special_tokens</span><span class="ͼ1e">=</span><span class="ͼ17">False</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"</span><span class="ͼ1e">{</span><span class="ͼ19">index</span>:<span class="ͼ17">02d</span><span class="ͼ1e">}</span><span class="ͼ1g">  id=</span><span class="ͼ1e">{</span><span class="ͼ19">token_id</span>:<span class="ͼ17">6d</span><span class="ͼ1e">}</span><span class="ͼ1g">  text=</span><span class="ͼ1e">{</span><span class="ͼ19">piece</span><span class="ͼ17">!r</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"input_ids.shape      = </span><span class="ͼ1e">{</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">inputs</span><span class="ͼ1e">[</span><span class="ͼ1g">'input_ids'</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ19">shape</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 预测下一个 token，同时打印中间向量和原始分数</span></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">inspect_forward</span><span class="ͼ1e">(</span><span class="ͼ19">model</span><span class="ͼ1e">,</span> <span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span> <span class="ͼ19">inputs</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">input_ids</span> <span class="ͼ1e">=</span> <span class="ͼ19">inputs</span><span class="ͼ1e">[</span><span class="ͼ1g">"input_ids"</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">embeddings</span> <span class="ͼ1e">=</span> <span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ1c">get_input_embeddings</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">(</span><span class="ͼ19">input_ids</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"EMBEDDINGS"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"embeddings.shape        = </span><span class="ͼ1e">{</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">embeddings</span><span class="ͼ1e">.</span><span class="ͼ19">shape</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ18">with</span> <span class="ͼ19">torch</span><span class="ͼ1e">.</span><span class="ͼ1c">inference_mode</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">outputs</span> <span class="ͼ1e">=</span> <span class="ͼ1c">model</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ17">**</span><span class="ͼ19">inputs</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">output_hidden_states</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">use_cache</span><span class="ͼ1e">=</span><span class="ͼ17">False</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_states</span><span class="ͼ1e">)</span> <span class="ͼ1e">!=</span> <span class="ͼ19">model</span><span class="ͼ1e">.</span><span class="ͼ19">config</span><span class="ͼ1e">.</span><span class="ͼ19">num_hidden_layers</span> <span class="ͼ1e">+</span> <span class="ͼ1d">1</span>:</div><div class="cm-line"> <span class="ͼ18">raise</span> <span class="ͼ1c">AssertionError</span><span class="ͼ1e">(</span><span class="ͼ1g">"Unexpected hidden state count"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"HIDDEN STATES"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"hidden_states.count     = </span><span class="ͼ1e">{</span><span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_states</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"hidden_states[0].shape  = </span><span class="ͼ1e">{</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_states</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ19">shape</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"hidden_states[-1].shape = </span><span class="ͼ1e">{</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_states</span><span class="ͼ1e">[</span><span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ19">shape</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">first_values</span> <span class="ͼ1e">=</span> <span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_states</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">]</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">,</span> <span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">,</span> :<span class="ͼ1d">6</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ1c">float</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">cpu</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">tolist</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">last_values</span> <span class="ͼ1e">=</span> <span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">hidden_states</span><span class="ͼ1e">[</span><span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">]</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">,</span> <span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">,</span> :<span class="ͼ1d">6</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ1c">float</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">cpu</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">tolist</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"last token before layer 0  = </span><span class="ͼ1e">{</span><span class="ͼ1e">[</span><span class="ͼ1c">round</span><span class="ͼ1e">(</span><span class="ͼ19">value</span><span class="ͼ1e">,</span> <span class="ͼ1d">5</span><span class="ͼ1e">)</span> <span class="ͼ18">for</span> <span class="ͼ19">value</span> <span class="ͼ17">in</span> <span class="ͼ19">first_values</span><span class="ͼ1e">]</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"last token final state     = </span><span class="ͼ1e">{</span><span class="ͼ1e">[</span><span class="ͼ1c">round</span><span class="ͼ1e">(</span><span class="ͼ19">value</span><span class="ͼ1e">,</span> <span class="ͼ1d">5</span><span class="ͼ1e">)</span> <span class="ͼ18">for</span> <span class="ͼ19">value</span> <span class="ͼ17">in</span> <span class="ͼ19">last_values</span><span class="ͼ1e">]</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1c">print_section</span><span class="ͼ1e">(</span><span class="ͼ1g">"NEXT TOKEN LOGITS"</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1g">f"logits.shape = </span><span class="ͼ1e">{</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">logits</span><span class="ͼ1e">.</span><span class="ͼ19">shape</span><span class="ͼ1e">)</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ19">probabilities</span> <span class="ͼ1e">=</span> <span class="ͼ19">torch</span><span class="ͼ1e">.</span><span class="ͼ1c">softmax</span><span class="ͼ1e">(</span><span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">logits</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">,</span> <span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ1c">float</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span> <span class="ͼ19">dim</span><span class="ͼ1e">=</span><span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">top_probabilities</span><span class="ͼ1e">,</span> <span class="ͼ19">top_ids</span> <span class="ͼ1e">=</span> <span class="ͼ19">torch</span><span class="ͼ1e">.</span><span class="ͼ1c">topk</span><span class="ͼ1e">(</span><span class="ͼ19">probabilities</span><span class="ͼ1e">,</span> <span class="ͼ19">k</span><span class="ͼ1e">=</span><span class="ͼ1d">5</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">token_id</span><span class="ͼ1e">,</span> <span class="ͼ19">probability</span> <span class="ͼ17">in</span> <span class="ͼ1c">zip</span><span class="ͼ1e">(</span><span class="ͼ19">top_ids</span><span class="ͼ1e">.</span><span class="ͼ1c">tolist</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span> <span class="ͼ19">top_probabilities</span><span class="ͼ1e">.</span><span class="ͼ1c">tolist</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">token</span> <span class="ͼ1e">=</span> <span class="ͼ19">tokenizer</span><span class="ͼ1e">.</span><span class="ͼ1c">decode</span><span class="ͼ1e">(</span><span class="ͼ1e">[</span><span class="ͼ19">token_id</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span> <span class="ͼ19">skip_special_tokens</span><span class="ͼ1e">=</span><span class="ͼ17">False</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">logit</span> <span class="ͼ1e">=</span> <span class="ͼ19">outputs</span><span class="ͼ1e">.</span><span class="ͼ19">logits</span><span class="ͼ1e">[</span><span class="ͼ1d">0</span><span class="ͼ1e">,</span> <span class="ͼ1e">-</span><span class="ͼ1d">1</span><span class="ͼ1e">,</span> <span class="ͼ19">token_id</span><span class="ͼ1e">]</span><span class="ͼ1e">.</span><span class="ͼ1c">float</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">item</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ1g">f"id=</span><span class="ͼ1e">{</span><span class="ͼ19">token_id</span>:<span class="ͼ17">6d</span><span class="ͼ1e">}</span><span class="ͼ1g">  token=</span><span class="ͼ1e">{</span><span class="ͼ19">token</span><span class="ͼ17">!r</span>:<span class="ͼ17">14</span><span class="ͼ1e">}</span><span class="ͼ1g">  "</span></div><div class="cm-line"> <span class="ͼ1g">f"logit=</span><span class="ͼ1e">{</span><span class="ͼ19">logit</span>:<span class="ͼ17">.4f</span><span class="ͼ1e">}</span><span class="ͼ1g">  probability=</span><span class="ͼ1e">{</span><span class="ͼ19">probability</span>:<span class="ͼ17">.6f</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">main</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">question</span> <span class="ͼ1e">=</span> <span class="ͼ1c">parse_question</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">config</span><span class="ͼ1e">,</span> <span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span> <span class="ͼ19">model</span><span class="ͼ1e">,</span> <span class="ͼ19">device</span> <span class="ͼ1e">=</span> <span class="ͼ1c">load_model</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">enable_thinking</span> <span class="ͼ1e">=</span> <span class="ͼ17">True</span></div><div class="cm-line"> <span class="ͼ19">prompt</span><span class="ͼ1e">,</span> <span class="ͼ19">inputs</span> <span class="ͼ1e">=</span> <span class="ͼ1c">prepare_input</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">device</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">question</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">enable_thinking</span><span class="ͼ1e">=</span><span class="ͼ19">enable_thinking</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1c">inspect_model</span><span class="ͼ1e">(</span><span class="ͼ19">config</span><span class="ͼ1e">,</span> <span class="ͼ19">model</span><span class="ͼ1e">,</span> <span class="ͼ19">device</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">inspect_input</span><span class="ͼ1e">(</span><span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span> <span class="ͼ19">prompt</span><span class="ͼ1e">,</span> <span class="ͼ19">inputs</span><span class="ͼ1e">,</span> <span class="ͼ19">enable_thinking</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1c">inspect_forward</span><span class="ͼ1e">(</span><span class="ͼ19">model</span><span class="ͼ1e">,</span> <span class="ͼ19">tokenizer</span><span class="ͼ1e">,</span> <span class="ͼ19">inputs</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">if</span> <span class="ͼ19">__name__</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"__main__"</span>:</div><div class="cm-line"> <span class="ͼ1c">main</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

这个项目包含两个可以独立运行的实验：`predict_next_token.py` 展示模型怎样根据输入预测下一个 token，同时打印 embedding、隐藏状态和 logits；`generate_response.py` 调用 `generate()` 循环预测 token，生成一条完整回答。`model_setup.py` 保存两个实验共用的模型加载和输入准备代码。

这次只需要三个 Python 包：

```
torch==2.5.1
transformers==4.51.3
safetensors==0.7.0
```

`torch` 就是 PyTorch，`transformers` 提供模型结构和推理流程，`safetensors` 负责读取权重文件。

把上面的项目下载到本地并 [安装 uv](https://docs.astral.sh/uv/getting-started/installation/)。两个实验使用相同的问题，但彼此独立运行。

### 预测下一个 token

先运行 `predict_next_token.py`：

```
cd llm-inference-process
uv run --python 3.10 --with-requirements requirements.txt predict_next_token.py \
  "What is 2 + 3? Answer in one sentence."
```

命令最后双引号中的文字就是交给模型的问题。`uv` 会自动准备 Python 3.10 和依赖环境，第一次运行时，Transformers 会从 Hugging Face 下载大约 1.5GB 的模型文件，后续运行会直接使用本机缓存。

本文的输出来自 Apple M4 Max，程序会根据你的机器自动选择 GPU 或 CPU 进行计算。

我用上面的命令完整运行过一次。程序会打印模型结构、token、embedding、隐藏状态和下一 token 的候选概率，最后一段输出如下：

```
=== NEXT TOKEN LOGITS ===
logits.shape = [1, 21, 151936]
id=151667  token='<think>'       logit=30.5938  probability=0.999660
id=151644  token='<|im_start|>'  logit=20.4375  probability=0.000039
id=151645  token='<|im_end|>'    logit=19.6250  probability=0.000017
id=151668  token='</think>'      logit=19.5469  probability=0.000016
id= 33137  token='enson'         logit=18.7812  probability=0.000007
```

这说明输入已经经过 embedding 和 28 层 Transformer，模型算出了下一个 token 的概率分布。后文会从模型加载开始，逐段解释这些中间结果。

### 生成完整回答

接着运行 `generate_response.py`：

```
uv run --python 3.10 --with-requirements requirements.txt generate_response.py \
  "What is 2 + 3? Answer in one sentence."
```

这个脚本会从同一份输入重新开始，独立执行完整的生成循环，最后得到：

```
=== USER-FACING RESPONSE ===
{
  "id": "chatcmpl-local",
  "object": "chat.completion",
  "model": "Qwen/Qwen3-0.6B",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "reasoning_content": "Okay, the user is asking what 2 plus 3 is...",
        "content": "2 plus 3 equals 5."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 21,
    "completion_tokens": 96,
    "total_tokens": 117
  }
}
```

如果最后能看到 `content` 和 `finish_reason: stop`，就说明模型已经成功完成了一次推理。下一 token 预测和完整回答生成都跑通了，下面从加载模型开始，逐段拆解这些输出是怎么产生的。

## 把模型文件加载进内存

[看懂 Hugging Face 和模型文件](https://labuladong.online/zh/ai-coding/basics/hugging-face-model-files/) 把模型仓库中最重要的文件分成三类：配置文件、tokenizer 文件和权重文件，下面三条加载语句正好依次读取它们，完整实现位于 ：

```
# 读取 config.json，得到层数、隐藏维度、注意力头数等结构参数
config = AutoConfig.from_pretrained(MODEL_ID, revision=MODEL_REVISION)

# 读取 tokenizer.json 和 tokenizer_config.json
# 得到文字与 token ID 的转换规则，以及模型自带的 Chat Template
tokenizer = AutoTokenizer.from_pretrained(MODEL_ID, revision=MODEL_REVISION)

# 根据 config 创建 28 层神经网络，并从 model.safetensors 加载模型权重
model = AutoModelForCausalLM.from_pretrained(
    MODEL_ID,
    revision=MODEL_REVISION,
    config=config,
    torch_dtype=dtype,
)

# 把模型移到 GPU 或 CPU，并切换到推理状态
model.to(device)
model.eval()
```

`AutoConfig` 读取 `config.json`。这一步只拿到网络的说明书，还没有建立神经网络，也没有加载 1.5GB 权重。

`AutoTokenizer` 得到的对象管着「文字 <-> token ID」的双向转换，后面拼对话模板、编码输入、解码输出都靠它。

`AutoModelForCausalLM.from_pretrained(...)` 会根据 `config.json` 中的 `model_type: qwen3` 选择 `Qwen3ForCausalLM`，创建 28 层网络，再从 `model.safetensors` 加载训练好的权重。其中 `CausalLM` 表示模型的任务是根据前文预测下一个 token。

本机通过  打印出的主要信息如下：

```
{
  "model_class": "Qwen3ForCausalLM",
  "device": "mps",
  "weight_dtype": "torch.float16",
  "total_parameters": 596049920,
  "vocab_size": 151936,
  "hidden_size": 1024,
  "num_hidden_layers": 28,
  "num_attention_heads": 16
}
```

这段 JSON 表明，Transformers 建立的是 `Qwen3ForCausalLM`，共有约 5.96 亿个参数。

`device` 的 `mps` 是 Apple 芯片的 GPU 后端，N 卡机器上会显示 `cuda`，没有 GPU 则是 `cpu`。仓库里存的是 BF16 权重，程序在 GPU 上把它转成 FP16 省显存，所以 `weight_dtype` 显示 `torch.float16`。

`vocab_size`、`hidden_size` 和 `num_attention_heads` 直接来自前面读取的 `config.json`，分别对应词表大小、embedding 维度和 16 个注意力头。`num_hidden_layers` 则是数了一遍真正建出来的网络层数，正好和配置里写的 28 对上。

## 注意力头长什么样

[LLM 是怎么预测下一个 token 的](https://labuladong.online/zh/ai-coding/basics/llm-token-prediction/) 用这张图追踪过一个 token 穿过多头注意力和 28 层的流程：

这张图把每个头画成独立的一组 `Q`、`K`、`V`。模型加载后， 打印了第 0 层的真实结构：

```
# 打印第 0 层 Transformer 的真实结构
print(model.base_model.layers[0])
```

输出如下，我省略了几行归一化层：

```
Qwen3DecoderLayer(
  (self_attn): Qwen3Attention(
    (q_proj): Linear(in_features=1024, out_features=2048, bias=False)
    (k_proj): Linear(in_features=1024, out_features=1024, bias=False)
    (v_proj): Linear(in_features=1024, out_features=1024, bias=False)
    (o_proj): Linear(in_features=2048, out_features=1024, bias=False)
    ...
  )
  (mlp): Qwen3MLP(
    (gate_proj): Linear(in_features=1024, out_features=3072, bias=False)
    (up_proj): Linear(in_features=1024, out_features=3072, bias=False)
    (down_proj): Linear(in_features=3072, out_features=1024, bias=False)
    (act_fn): SiLU()
  )
  ...
)
```

`self_attn` 里没有并排的 16 个头，而是 `q_proj`、`k_proj`、`v_proj` 三个**线性层（Linear）**。它们用权重矩阵 `W` 把输入向量转换成 `Q`、`K`、`V`：

图里 `q_proj` 一次输出 2048 维的 `Q`，再切成 16 段，每个头拿 128 维。`K`、`V` 只切成 8 段，相邻两个头共用一段，所以 `k_proj`、`v_proj` 的输出是 1024 维。这就是前文讲 KV cache 时提过的**分组查询注意力（GQA）**。

Concat 后的 Linear 对应 `o_proj`，FFN 对应 `mlp`。这样，原理图和代码里的模型结构就对上了。

## `messages` 数组填入对话模板

模型加载好了，接下来准备输入。[上下文是什么？token 怎么计费？](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 讲过，应用程序通常使用 `messages` 数组表示对话：

```
# 把命令行问题组织成应用程序常用的 messages 格式
messages = [
    {
        "role": "user",
        "content": question,
    }
]
```

其中 `question` 就是用户传入的问题。不过，神经网络不认识 Python 列表、JSON、`role` 或 `content`。这些只是应用程序为了方便组织数据而定义的结构，真正交给 tokenizer 的仍然是一整段连续文本。

接下来， 调用 `apply_chat_template` 将 `messages` 数组转化为模型认识的文本：

```
prompt = tokenizer.apply_chat_template(
    messages,
    tokenize=False,
    add_generation_prompt=True,
    enable_thinking=enable_thinking,
)
```

`tokenize=False` 表示暂时不转换成 token ID，只返回拼好的字符串，得到的 `prompt` 是：

```
<|im_start|>user
What is 2 + 3? Answer in one sentence.<|im_end|>
<|im_start|>assistant
```

前文 [看懂 Hugging Face 和模型文件](https://labuladong.online/zh/ai-coding/basics/hugging-face-model-files/) 讲过，`tokenizer_config.json` 中保存着模型的对话模板。`<|im_start|>`、`<|im_end|>` 来自 ChatML 这套通用格式，Qwen 系列一直沿用：前者表示一条消息开始，后者表示消息结束，中间的 `user` 表示这是用户消息，其他模型可能使用完全不同的消息分隔标记。

`add_generation_prompt=True` 负责补上最后的 assistant，相当于告诉模型：现在轮到你继续往下写了。

对本文这种只有一条用户消息的情况，模板做的事情等价于这样一段字符串拼接：

```
# 开启 thinking 时留空 assistant 内容，让模型自己生成 <think>
assistant_prompt = "<|im_start|>assistant\n"
if not enable_thinking:
    # 关闭 thinking 时预填一个空思考块，让模型直接生成正式回答
    assistant_prompt += "<think>\n\n</think>\n\n"

# 手动拼出模型真正需要的字符串
manual_prompt = f"<|im_start|>user\n{question}<|im_end|>\n{assistant_prompt}"
```

**注意看这个 `enable_thinking` 并不是传给神经网络的参数，而是让 Chat Template 拼出不同的 prompt，从而控制模型是否开启思考模式**。

模型在训练时就学会了先生成 `<think>...</think>` 这段思维链，再输出真正的回复内容。

开启思考模式时，prompt 拼到 `<|im_start|>assistant` 就停住，LLM 续写时自然会自己写出 `<think>...</think>`。

关闭思考模式时，模板替它预先填上一个空的 `<think>\n\n</think>`，LLM 看到标记已经闭合，就跳过思考直接给出回答。

本文用的是 `enable_thinking=True`，所以拼出来的 prompt 里看不到 `<think>`，那部分交给模型自己生成。

和 `<|im_start|>`、`<|im_end|>` 类似，不同模型的思维链标记也可能不同，也许不是 `<think>...</think>` 这种格式，但其本质就是一些模型训练时使用的特殊标记字符。

实际项目直接调用 [`apply_chat_template`](https://huggingface.co/docs/transformers/main/chat_template_basics) 方法，读取模型仓库自带的模板组装文本，就不会出错。

## Tokenizer 把字符串变成张量

得到模板字符串后，程序才 ：

```
# 根据 tokenizer.json，把 prompt 字符串转换成 token ID 序列
inputs = tokenizer(
    prompt,
    add_special_tokens=False,
    return_tensors="pt",
).to(device)
```

模板已经把 `<|im_start|>` 这些标记写进字符串了，`add_special_tokens=False` 是不让 tokenizer 再按自己的规矩往两端补边界 token。`return_tensors="pt"` 中的 `pt` 表示返回 PyTorch 张量，末尾的 `.to(device)` 把张量搬到前面选好的 GPU 或 CPU 上。

脚本再通过  逐个还原并打印这些 token：

```
# 打印 token ID 的详细情况
print_section("TOKENS")
input_ids = inputs["input_ids"][0]
for index, token_id in enumerate(input_ids.tolist()):
    piece = tokenizer.decode([token_id], skip_special_tokens=False)
    print(f"{index:02d}  id={token_id:6d}  text={piece!r}")
print(f"input_ids.shape      = {list(inputs['input_ids'].shape)}")
```

这段模板最终得到 21 个 token，程序打印的部分输出如下：

```
00  id=151644  text='<|im_start|>'
01  id=   872  text='user'
02  id=   198  text='\n'
03  id=  3838  text='What'
04  id=   374  text=' is'
05  id=   220  text=' '
06  id=    17  text='2'
07  id=   488  text=' +'
08  id=   220  text=' '
09  id=    18  text='3'
...
16  id=151645  text='<|im_end|>'
17  id=   198  text='\n'
18  id=151644  text='<|im_start|>'
19  id= 77091  text='assistant'
20  id=   198  text='\n'
input_ids.shape      = [1, 21]
```

注意 `" is"`、`" +"` 前面带着空格，说明空格也是 token 内容的一部分，`<|im_start|>` 等控制标记和换行同样有自己的整数 ID。

这 21 个整数 ID 保存在 `input_ids` 张量中，最后一行打印的 `[1, 21]` 就是它的 shape：开头的 `1` 表示当前只有一条输入，`21` 表示这条输入共有 21 个 token。

这些整数 ID 还不能直接参加注意力计算，模型首先用 ：

```
# 在 embedding 权重矩阵中查表，把每个 token ID 换成 1024 维向量
embeddings = model.get_input_embeddings()(input_ids)

print_section("EMBEDDINGS")
print(f"embeddings.shape        = {list(embeddings.shape)}")
```

打印结果是：

```
embeddings.shape        = [1, 21, 1024]
```

21 个 token 各自变成一个 1024 维向量，这就和前文打印出的 `vocab_size: 151936`、`hidden_size: 1024` 对上了：embedding 矩阵共有 151,936 行，每行 1024 个数。token ID 是表格的行号，取出的那一行就是对应 token 的初始向量。

## token 预测的完整流程

把整段输入 token 送进模型，依次经过 embedding 和 28 层 Transformer，最后得到 logits。数据从输入一路算到输出，这整个过程就叫一次**前向计算**。为了观察中间发生了什么，程序还要求模型保留每一层的输出：

```
# 让输入向量穿过 28 层 Transformer，并保留每一层的输出
with torch.inference_mode():
    outputs = model(
        **inputs,
        output_hidden_states=True,
        use_cache=False,
    )

print(f"hidden_states.count     = {len(outputs.hidden_states)}")
print(f"hidden_states[0].shape  = {list(outputs.hidden_states[0].shape)}")
print(f"hidden_states[-1].shape = {list(outputs.hidden_states[-1].shape)}")
first_values = outputs.hidden_states[0][0, -1, :6].float().cpu().tolist()
last_values = outputs.hidden_states[-1][0, -1, :6].float().cpu().tolist()
print(f"last token before layer 0  = {[round(value, 5) for value in first_values]}")
print(f"last token final state     = {[round(value, 5) for value in last_values]}")
```

`use_cache=False` 关掉的是 [KV cache](https://labuladong.online/zh/ai-coding/basics/llm-token-prediction/)，这里只看单步计算用不上它，后面逐个生成 token 时才需要打开。

这里的 **hidden state（隐藏状态）**，就是每个 token 在各个阶段得到的 1024 维向量。程序实际得到：

```
hidden_states.count     = 29
hidden_states[0].shape  = [1, 21, 1024]
hidden_states[-1].shape = [1, 21, 1024]
```

为什么是 29 组？第 0 组是 embedding 后的初始向量，中间各组记录逐层状态，最后一组是经过第 28 层、再做一次统一归一化后的最终隐藏状态。

取最后一个输入 token 的前 6 个数字比较，本机输出是：

```
last token before layer 0  = [-0.0415, 0.05225, -0.06348, -0.03857, 0.02466, -0.00522]
last token final state     = [2.38672, -64.6875, 0.03601, 16.92188, 0.49951, -5.17969]
```

两边都是 1024 维，但具体数字已经完全不同。每层的注意力让 token 吸收前文信息，经过 28 轮后，最后一个位置的向量已经包含整段输入的信息。

还包含一个名为 **logits** 的张量，用最终的隐藏状态经过一些运算，就得到了词表中 151,936 个 token 的分数。

Transformers 对因果语言模型输出的 [官方定义](https://huggingface.co/docs/transformers/main_classes/output#transformers.modeling_outputs.CausalLMOutputWithPast) 也是「softmax 之前、对词表中每个 token 的预测分数」。

本次输出的 shape 是：

```
logits.shape = [1, 21, 151936]
```

三个数字分别表示：一条输入、21 个输入位置、词表中的 151,936 个候选 token。也就是说，模型为每个位置都算了一份完整词表分数。

生成下一个 token 时只需要最后一个位置，所以程序只取最后那一份分数，再用  把它转换成总和为 1 的概率：

```
# 取最后一个位置的 logits，再转换成下一个 token 的候选概率
probabilities = torch.softmax(outputs.logits[0, -1].float(), dim=-1)
```

概率最高的 5 个候选是：

```
id=151667  token='<think>'       logit=30.5938  probability=0.999660
id=151644  token='<|im_start|>'  logit=20.4375  probability=0.000039
id=151645  token='<|im_end|>'    logit=19.6250  probability=0.000017
id=151668  token='</think>'      logit=19.5469  probability=0.000016
id= 33137  token='enson'         logit=18.7812  probability=0.000007
```

`<think>` 的概率达到 99.966%，符合我们的预期：Chat Template 开启了 thinking，assistant 消息开始后，模型首先生成思考区的开始标记。

这就是 [LLM 是怎么预测下一个 token 的](https://labuladong.online/zh/ai-coding/basics/llm-token-prediction/) 所说的「给整个词表打分，再选出下一个 token」。这一份分数不是一句回答，只是**下一个 token 预测**的概率分布。

## 循环预测，生成完整回答

前一个脚本只观察了一次预测。`generate_response.py` 则把新 token 追加到输入末尾，再预测一次，如此循环，直到得到完整回答。

在实际开发中，这个循环不用自己写。Transformers 库封装了一个 `generate` 方法，调用一次就会自动帮我们跑这个流程， 用的就是它：

```
# 固定随机种子，让这次实验的输出可以复现
torch.manual_seed(42)

# generate 会重复执行“计算 logits -> 选择 token -> 追加到末尾”
with torch.inference_mode():
    generated_ids = model.generate(
        **inputs,
        # 限制生成的 token 数量上限
        max_new_tokens=256,
        do_sample=True,
        # 按照模型卡推荐设置 temperature, top_p, top_k 等参数
        temperature=0.6,
        top_p=0.95,
        top_k=20,
        pad_token_id=tokenizer.pad_token_id,
        eos_token_id=model.generation_config.eos_token_id,
        # 开启 kv cache
        use_cache=True,
    )
```

thinking 模式按照 [Qwen3 模型卡](https://huggingface.co/Qwen/Qwen3-0.6B) 的建议启用采样，使用 `temperature=0.6`、`top_p=0.95` 和 `top_k=20`。

`generate` 持续执行这套循环，直到遇到结束 token 或达到长度限制。

这次输入有 21 个 token，输出有 96 个 token，完整序列共有 117 个 token：

```
input token count    = 21
full token count     = 117
response token count = 96
```

`generated_ids` 包含「原始输入 + 新生成内容」，所以程序可以根据输入长度切片：

```
# 获取输入的 token 长度
input_length = inputs["input_ids"].shape[1]

# 切掉原始输入，只保留模型生成的部分
response_ids = generated_ids[0, input_length:]
```

`response_ids` 才是模型新生成的 96 个 token ID。完整列表很长，大概长这样：

```
[151667, 198, 32313, 11, 279, ..., 624, 151668, 271,
 17, 5519, 220, 18, 16819, 220, 20, 13, 151645]
```

其中大部分 ID 都是 `vocab.json` 那份基础词表里的词，但有少数是记在 `tokenizer.json` 的特殊 token 列表中，比如：`151667` 是 `<think>`，`151668` 是 `</think>`，最后的 `151645` 是 `<|im_end|>`。它们已经把思考区、正式回答和消息结束位置标出来了。

## 组装结构化响应

根据词表把所有输出 token 进行 decode，能看到模型最原始的输出：

```
<think>
Okay, the user is asking what 2 plus 3 is. Let me think. Well, basic
arithmetic. Adding two numbers together. So 2 plus 3 would be 5. But
they want the answer in one sentence. Let me make sure I'm not mixing
up anything. No, addition is straightforward. So the answer is 5. Just
need to phrase it clearly without any extra words.
</think>

2 plus 3 equals 5.<|im_end|>
```

模型并不直接返回 `choices`、`content` 和 `usage` 这些结构化字段，而是生成了上面这一串文本。

推理程序通过  处理这些标记，把 `<think>...</think>` 中间的内容作为模型的思维链 `thinking_ids`，把剩余部分作为最终的输出 `answer_ids`：

```
# 查出 <think> 和 </think> 对应的整数 ID
token_ids = response_ids.tolist()
think_start_id = tokenizer.convert_tokens_to_ids("<think>")
think_end_id = tokenizer.convert_tokens_to_ids("</think>")

# 正常情况：以 </think> 为界，前面是思考，后面是正式回答
if think_end_id in token_ids:
    split_at = token_ids.index(think_end_id)
    thinking_start = 1 if token_ids[0] == think_start_id else 0
    thinking_ids = response_ids[thinking_start:split_at]
    answer_ids = response_ids[split_at + 1:]

# 可能出现长度截断：出现 <think>，但还没有生成 </think>
elif token_ids and token_ids[0] == think_start_id:
    thinking_ids = response_ids[1:]
    answer_ids = response_ids[:0]

# 没有 thinking 标记：全部 token 都是正式回答
else:
    thinking_ids = response_ids[:0]
    answer_ids = response_ids

# 最后把两段 token ID 分别还原成文字
# 就得到了思维链和最终回复两部分内容
reasoning = tokenizer.decode(thinking_ids, skip_special_tokens=True).strip()
content = tokenizer.decode(answer_ids, skip_special_tokens=True).strip()
```

`skip_special_tokens=True` 会过滤 `<|im_end|>` 等控制标记。程序再检查最后一个 ID 是否属于生成配置 `generation_config.json` 里列出的结束 token，得到 `finish_reason: stop`；如果达到 256 个新 token 的长度上限，则得到 `finish_reason: length`，这些字段都是应用程序根据控制标记和停止位置整理出来的。

程序最后把这些信息组装成一份结构化结果：

```
{
  "id": "chatcmpl-local",
  "object": "chat.completion",
  "model": "Qwen/Qwen3-0.6B",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "reasoning_content": "Okay, the user is asking what 2 plus 3 is. Let me think. Well, basic arithmetic. Adding two numbers together. So 2 plus 3 would be 5. But they want the answer in one sentence. Let me make sure I'm not mixing up anything. No, addition is straightforward. So the answer is 5. Just need to phrase it clearly without any extra words.",
        "content": "2 plus 3 equals 5."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 21,
    "completion_tokens": 96,
    "total_tokens": 117
  }
}
```

这个格式应该很眼熟：[如何调用 LLM 接口](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 里用 curl 调 DeepSeek，拿回来的响应就是这个结构，回答同样放在 `choices[0].message.content` 里。

`usage` 里的 21、96、117 就是前面数出来的输入、输出和总 token 数。你调云端 API 时按 token 计费，数的也是这些。

所以 API 中看起来很规整的字段，其实位于原始模型之外：模型负责生成连续 token，推理程序负责识别控制 token、切分内容并包装成结构化的 JSON。

## 总结

说到底，LLM 推理做的事情并不神秘：

1. 先把问题变成 token，让它们经过 embedding 和一层层 Transformer，算出下一个 token 的概率。
2. 选出一个 token，接到输入末尾，再算下一轮。

所有 LLM 的回答就是这样一个 token 一个 token「接」出来的。

模型负责预测，推理程序负责让这场 token 接龙不断进行，并在遇到结束标记时停下来。

最后，它再把 thinking 和正式回答拆开，包装成我们在 API 中看到的 JSON。
