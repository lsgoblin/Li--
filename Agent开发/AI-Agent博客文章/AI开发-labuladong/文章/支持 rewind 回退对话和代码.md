> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/rewind/](https://labuladong.online/zh/ai-coding/coding-agent/rewind/)

# 支持 rewind 回退对话和代码

这一篇给我们的 My Claude Code 工具补一个日常最实用的命令：`/rewind`，它的使用场景就是回退对话和代码。

比如你让 Agent 帮你加个功能，它给你改了一些文件之后，你突然改变想法了，或者发现它理解有些偏差，那这就需要回退代码，把刚才的改动撤销。

最简单的办法是利用 Git 工具，比如每次开始任务之前都新开一个 Git worktree，保持一个干净的 Git 工作区，每个小功能都做一次 Git commit，方便追踪代码改动。

但在 Agent 工作过程中，可能你会和他多轮对话，每轮对话都可能产生代码改动，如果每轮对话产生的改动都做一次 Git commit，会导致 Git 历史非常琐碎，反而失去了 Git 版本管理的关键能力。

所以实际情况中，一般把独立的功能开发、Bug fix 作为 Git commit 进行管理，Agent 多轮对话中的连续代码改动，由 Agent 工具自己提供撤销改动等功能。

Claude Code 的 `/rewind` 命令就是干这个用的。选中一条历史消息，它会问你要回退什么：只回退对话、只回退文件，还是两样一起退。

**回退对话是简单的**，前面 [持久化聊天记录](https://labuladong.online/zh/ai-coding/coding-agent/resume/) 已经介绍过了，对话历史就是一个消息列表，如果想回退到之前的某次对话，直接把消息列表截断就可以了。

**回退文件会复杂一些**，得在 Agent 干活的过程中就把改动过的文件记录下来，才能准确地恢复之前的文件内容。

所以下面先讲如何回退对话，再细说如何回退文件。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

<div class="my-6" data-playground-id="rewind" data-project-container="true" data-project-slug="coding-agent-rewind"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="my-claude-code /rewind 完整项目">my-claude-code /rewind 完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="file_history.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="file_history.py">file_history.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ40 ͼ16 ͼ3w ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 3144px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 14px;">2</div><div class="cm-gutterElement" style="height: 14px;">3</div><div class="cm-gutterElement" style="height: 14px;">4</div><div class="cm-gutterElement" style="height: 14px;">5</div><div class="cm-gutterElement" style="height: 14px;">6</div><div class="cm-gutterElement" style="height: 14px;">7</div><div class="cm-gutterElement" style="height: 14px;">8</div><div class="cm-gutterElement" style="height: 14px;">9</div><div class="cm-gutterElement" style="height: 14px;">10</div><div class="cm-gutterElement" style="height: 14px;">11</div><div class="cm-gutterElement" style="height: 14px;">12</div><div class="cm-gutterElement" style="height: 14px;">13</div><div class="cm-gutterElement" style="height: 14px;">14</div><div class="cm-gutterElement" style="height: 14px;">15</div><div class="cm-gutterElement" style="height: 14px;">16</div><div class="cm-gutterElement" style="height: 14px;">17</div><div class="cm-gutterElement" style="height: 14px;">18</div><div class="cm-gutterElement" style="height: 14px;">19</div><div class="cm-gutterElement" style="height: 14px;">20</div><div class="cm-gutterElement" style="height: 14px;">21</div><div class="cm-gutterElement" style="height: 14px;">22</div><div class="cm-gutterElement" style="height: 14px;">23</div><div class="cm-gutterElement" style="height: 14px;">24</div><div class="cm-gutterElement" style="height: 14px;">25</div><div class="cm-gutterElement" style="height: 14px;">26</div><div class="cm-gutterElement" style="height: 14px;">27</div><div class="cm-gutterElement" style="height: 14px;">28</div><div class="cm-gutterElement" style="height: 14px;">29</div><div class="cm-gutterElement" style="height: 14px;">30</div><div class="cm-gutterElement" style="height: 14px;">31</div><div class="cm-gutterElement" style="height: 14px;">32</div><div class="cm-gutterElement" style="height: 14px;">33</div><div class="cm-gutterElement" style="height: 14px;">34</div><div class="cm-gutterElement" style="height: 14px;">35</div><div class="cm-gutterElement" style="height: 14px;">36</div><div class="cm-gutterElement" style="height: 14px;">37</div><div class="cm-gutterElement" style="height: 14px;">38</div><div class="cm-gutterElement" style="height: 14px;">39</div><div class="cm-gutterElement" style="height: 14px;">40</div><div class="cm-gutterElement" style="height: 14px;">41</div><div class="cm-gutterElement" style="height: 14px;">42</div><div class="cm-gutterElement" style="height: 14px;">43</div><div class="cm-gutterElement" style="height: 14px;">44</div><div class="cm-gutterElement" style="height: 14px;">45</div><div class="cm-gutterElement" style="height: 14px;">46</div><div class="cm-gutterElement" style="height: 14px;">47</div><div class="cm-gutterElement" style="height: 14px;">48</div><div class="cm-gutterElement" style="height: 14px;">49</div><div class="cm-gutterElement" style="height: 14px;">50</div><div class="cm-gutterElement" style="height: 14px;">51</div><div class="cm-gutterElement" style="height: 14px;">52</div><div class="cm-gutterElement" style="height: 14px;">53</div><div class="cm-gutterElement" style="height: 14px;">54</div><div class="cm-gutterElement" style="height: 14px;">55</div><div class="cm-gutterElement" style="height: 14px;">56</div><div class="cm-gutterElement" style="height: 14px;">57</div><div class="cm-gutterElement" style="height: 14px;">58</div><div class="cm-gutterElement" style="height: 14px;">59</div><div class="cm-gutterElement" style="height: 14px;">60</div><div class="cm-gutterElement" style="height: 14px;">61</div><div class="cm-gutterElement" style="height: 14px;">62</div><div class="cm-gutterElement" style="height: 14px;">63</div><div class="cm-gutterElement" style="height: 14px;">64</div><div class="cm-gutterElement" style="height: 14px;">65</div><div class="cm-gutterElement" style="height: 14px;">66</div><div class="cm-gutterElement" style="height: 14px;">67</div><div class="cm-gutterElement" style="height: 14px;">68</div><div class="cm-gutterElement" style="height: 14px;">69</div><div class="cm-gutterElement" style="height: 14px;">70</div><div class="cm-gutterElement" style="height: 14px;">71</div><div class="cm-gutterElement" style="height: 14px;">72</div><div class="cm-gutterElement" style="height: 14px;">73</div><div class="cm-gutterElement" style="height: 14px;">74</div><div class="cm-gutterElement" style="height: 14px;">75</div><div class="cm-gutterElement" style="height: 14px;">76</div><div class="cm-gutterElement" style="height: 14px;">77</div><div class="cm-gutterElement" style="height: 14px;">78</div><div class="cm-gutterElement" style="height: 14px;">79</div><div class="cm-gutterElement" style="height: 14px;">80</div><div class="cm-gutterElement" style="height: 14px;">81</div><div class="cm-gutterElement" style="height: 14px;">82</div><div class="cm-gutterElement" style="height: 14px;">83</div><div class="cm-gutterElement" style="height: 14px;">84</div><div class="cm-gutterElement" style="height: 14px;">85</div><div class="cm-gutterElement" style="height: 14px;">86</div><div class="cm-gutterElement" style="height: 14px;">87</div><div class="cm-gutterElement" style="height: 14px;">88</div><div class="cm-gutterElement" style="height: 14px;">89</div><div class="cm-gutterElement" style="height: 14px;">90</div><div class="cm-gutterElement" style="height: 14px;">91</div><div class="cm-gutterElement" style="height: 14px;">92</div><div class="cm-gutterElement" style="height: 14px;">93</div><div class="cm-gutterElement" style="height: 14px;">94</div><div class="cm-gutterElement" style="height: 14px;">95</div><div class="cm-gutterElement" style="height: 14px;">96</div><div class="cm-gutterElement" style="height: 14px;">97</div><div class="cm-gutterElement" style="height: 14px;">98</div><div class="cm-gutterElement" style="height: 14px;">99</div><div class="cm-gutterElement" style="height: 14px;">100</div><div class="cm-gutterElement" style="height: 14px;">101</div><div class="cm-gutterElement" style="height: 14px;">102</div><div class="cm-gutterElement" style="height: 14px;">103</div><div class="cm-gutterElement" style="height: 14px;">104</div><div class="cm-gutterElement" style="height: 14px;">105</div><div class="cm-gutterElement" style="height: 14px;">106</div><div class="cm-gutterElement" style="height: 14px;">107</div><div class="cm-gutterElement" style="height: 14px;">108</div><div class="cm-gutterElement" style="height: 14px;">109</div><div class="cm-gutterElement" style="height: 14px;">110</div><div class="cm-gutterElement" style="height: 14px;">111</div><div class="cm-gutterElement" style="height: 14px;">112</div><div class="cm-gutterElement" style="height: 14px;">113</div><div class="cm-gutterElement" style="height: 14px;">114</div><div class="cm-gutterElement" style="height: 14px;">115</div><div class="cm-gutterElement" style="height: 14px;">116</div><div class="cm-gutterElement" style="height: 14px;">117</div><div class="cm-gutterElement" style="height: 14px;">118</div><div class="cm-gutterElement" style="height: 14px;">119</div><div class="cm-gutterElement" style="height: 14px;">120</div><div class="cm-gutterElement" style="height: 14px;">121</div><div class="cm-gutterElement" style="height: 14px;">122</div><div class="cm-gutterElement" style="height: 14px;">123</div><div class="cm-gutterElement" style="height: 14px;">124</div><div class="cm-gutterElement" style="height: 14px;">125</div><div class="cm-gutterElement" style="height: 14px;">126</div><div class="cm-gutterElement" style="height: 14px;">127</div><div class="cm-gutterElement" style="height: 14px;">128</div><div class="cm-gutterElement" style="height: 14px;">129</div><div class="cm-gutterElement" style="height: 14px;">130</div><div class="cm-gutterElement" style="height: 14px;">131</div><div class="cm-gutterElement" style="height: 14px;">132</div><div class="cm-gutterElement" style="height: 14px;">133</div><div class="cm-gutterElement" style="height: 14px;">134</div><div class="cm-gutterElement" style="height: 14px;">135</div><div class="cm-gutterElement" style="height: 14px;">136</div><div class="cm-gutterElement" style="height: 14px;">137</div><div class="cm-gutterElement" style="height: 14px;">138</div><div class="cm-gutterElement" style="height: 14px;">139</div><div class="cm-gutterElement" style="height: 14px;">140</div><div class="cm-gutterElement" style="height: 14px;">141</div><div class="cm-gutterElement" style="height: 14px;">142</div><div class="cm-gutterElement" style="height: 14px;">143</div><div class="cm-gutterElement" style="height: 14px;">144</div><div class="cm-gutterElement" style="height: 14px;">145</div><div class="cm-gutterElement" style="height: 14px;">146</div><div class="cm-gutterElement" style="height: 14px;">147</div><div class="cm-gutterElement" style="height: 14px;">148</div><div class="cm-gutterElement" style="height: 14px;">149</div><div class="cm-gutterElement" style="height: 14px;">150</div><div class="cm-gutterElement" style="height: 14px;">151</div><div class="cm-gutterElement" style="height: 14px;">152</div><div class="cm-gutterElement" style="height: 14px;">153</div><div class="cm-gutterElement" style="height: 14px;">154</div><div class="cm-gutterElement" style="height: 14px;">155</div><div class="cm-gutterElement" style="height: 14px;">156</div><div class="cm-gutterElement" style="height: 14px;">157</div><div class="cm-gutterElement" style="height: 14px;">158</div><div class="cm-gutterElement" style="height: 14px;">159</div><div class="cm-gutterElement" style="height: 14px;">160</div><div class="cm-gutterElement" style="height: 14px;">161</div><div class="cm-gutterElement" style="height: 14px;">162</div><div class="cm-gutterElement" style="height: 14px;">163</div><div class="cm-gutterElement" style="height: 14px;">164</div><div class="cm-gutterElement" style="height: 14px;">165</div><div class="cm-gutterElement" style="height: 14px;">166</div><div class="cm-gutterElement" style="height: 14px;">167</div><div class="cm-gutterElement" style="height: 14px;">168</div><div class="cm-gutterElement" style="height: 14px;">169</div><div class="cm-gutterElement" style="height: 14px;">170</div><div class="cm-gutterElement" style="height: 14px;">171</div><div class="cm-gutterElement" style="height: 14px;">172</div><div class="cm-gutterElement" style="height: 14px;">173</div><div class="cm-gutterElement" style="height: 14px;">174</div><div class="cm-gutterElement" style="height: 14px;">175</div><div class="cm-gutterElement" style="height: 14px;">176</div><div class="cm-gutterElement" style="height: 14px;">177</div><div class="cm-gutterElement" style="height: 14px;">178</div><div class="cm-gutterElement" style="height: 14px;">179</div><div class="cm-gutterElement" style="height: 14px;">180</div><div class="cm-gutterElement" style="height: 14px;">181</div><div class="cm-gutterElement" style="height: 14px;">182</div><div class="cm-gutterElement" style="height: 14px;">183</div><div class="cm-gutterElement" style="height: 14px;">184</div><div class="cm-gutterElement" style="height: 14px;">185</div><div class="cm-gutterElement" style="height: 14px;">186</div><div class="cm-gutterElement" style="height: 14px;">187</div><div class="cm-gutterElement" style="height: 14px;">188</div><div class="cm-gutterElement" style="height: 14px;">189</div><div class="cm-gutterElement" style="height: 14px;">190</div><div class="cm-gutterElement" style="height: 14px;">191</div><div class="cm-gutterElement" style="height: 14px;">192</div><div class="cm-gutterElement" style="height: 14px;">193</div><div class="cm-gutterElement" style="height: 14px;">194</div><div class="cm-gutterElement" style="height: 14px;">195</div><div class="cm-gutterElement" style="height: 14px;">196</div><div class="cm-gutterElement" style="height: 14px;">197</div><div class="cm-gutterElement" style="height: 14px;">198</div><div class="cm-gutterElement" style="height: 14px;">199</div><div class="cm-gutterElement" style="height: 14px;">200</div><div class="cm-gutterElement" style="height: 14px;">201</div><div class="cm-gutterElement" style="height: 14px;">202</div><div class="cm-gutterElement" style="height: 14px;">203</div><div class="cm-gutterElement" style="height: 14px;">204</div><div class="cm-gutterElement" style="height: 14px;">205</div><div class="cm-gutterElement" style="height: 14px;">206</div><div class="cm-gutterElement" style="height: 14px;">207</div><div class="cm-gutterElement" style="height: 14px;">208</div><div class="cm-gutterElement" style="height: 14px;">209</div><div class="cm-gutterElement" style="height: 14px;">210</div><div class="cm-gutterElement" style="height: 14px;">211</div><div class="cm-gutterElement" style="height: 14px;">212</div><div class="cm-gutterElement" style="height: 14px;">213</div><div class="cm-gutterElement" style="height: 14px;">214</div><div class="cm-gutterElement" style="height: 14px;">215</div><div class="cm-gutterElement" style="height: 14px;">216</div><div class="cm-gutterElement" style="height: 14px;">217</div><div class="cm-gutterElement" style="height: 14px;">218</div><div class="cm-gutterElement" style="height: 14px;">219</div><div class="cm-gutterElement" style="height: 14px;">220</div><div class="cm-gutterElement" style="height: 14px;">221</div><div class="cm-gutterElement" style="height: 14px;">222</div><div class="cm-gutterElement" style="height: 14px;">223</div><div class="cm-gutterElement" style="height: 14px;">224</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 14px; margin-top: 4px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 336px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 168px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 126px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 126px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 126px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 70px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 84px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 98px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 42px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 98px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 56px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 14px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 98px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 14px; margin-top: 28px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">文件检查点：在每条用户输入时给被跟踪的文件记一个检查点，/rewind 就能把代码和对话回退到过去某个时间点。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">两个记录时机：track_edit 在工具第一次碰某个文件时，把改动前的内容备份成 v1；</span></div><div class="cm-line"><span class="ͼ1g">make_checkpoint 在每条用户输入时执行，给内容有变化的跟踪文件存一个新版本。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">回退到某个检查点时：检查点里记过的文件恢复到对应版本；检查点里没记的跟踪文件</span></div><div class="cm-line"><span class="ͼ1g">回退到它的 v1（被碰过之前的状态）；v1 为 None 表示「当时还不存在」，回退时删除。</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1g">备份文件放在会话文件旁边的 file-history/&lt;session_id&gt;/ 目录；检查点元数据持久化在 checkpoints.json，</span></div><div class="cm-line"><span class="ͼ1g">所以 /resume 恢复会话后，过去的检查点照样能用。run_command 改动的文件不在跟踪范围内。</span></div><div class="cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">difflib</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">hashlib</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">json</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">os</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">shutil</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">time</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">dataclasses</span> <span class="ͼ18">import</span> <span class="ͼ19">asdict</span><span class="ͼ1e">,</span> <span class="ͼ19">dataclass</span><span class="ͼ1e">,</span> <span class="ͼ19">field</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pathlib</span> <span class="ͼ18">import</span> <span class="ͼ19">Path</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">session</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l">@</span><span class="ͼ19">dataclass</span></div><div class="cm-line"><span class="ͼ17">class</span> <span class="ͼ1b">Checkpoint</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    一个检查点，在用户输入进入对话历史之前建立。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ1l"># 检查点时刻对话历史的长度，回退对话就是截断到这个下标</span></div><div class="cm-line"> <span class="ͼ19">history_index</span>: <span class="ͼ19">int</span></div><div class="cm-line"> <span class="ͼ1l"># 用户输入原文，回退后回填输入框；列表展示时再截断</span></div><div class="cm-line"> <span class="ͼ19">prompt</span>: <span class="ͼ19">str</span></div><div class="cm-line"> <span class="ͼ19">timestamp</span>: <span class="ͼ19">float</span></div><div class="cm-line"> <span class="ͼ1l"># path -&gt; 检查点时刻该文件的版本号</span></div><div class="cm-line"> <span class="ͼ19">backups</span>: <span class="ͼ19">dict</span> <span class="ͼ1e">=</span> <span class="ͼ1c">field</span><span class="ͼ1e">(</span><span class="ͼ19">default_factory</span><span class="ͼ1e">=</span><span class="ͼ19">dict</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l">@</span><span class="ͼ19">dataclass</span></div><div class="cm-line"><span class="ͼ17">class</span> <span class="ͼ1b">FileChange</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    一个文件的改动：路径、发生了什么、行数增减。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">path</span>: <span class="ͼ19">str</span></div><div class="cm-line"> <span class="ͼ1l"># 回退计划里取 restore（恢复到目标版本）/ delete（目标版本不存在、删除）；单轮改动统计里取 create / edit / delete</span></div><div class="cm-line"> <span class="ͼ19">action</span>: <span class="ͼ19">str</span></div><div class="cm-line"> <span class="ͼ19">insertions</span>: <span class="ͼ19">int</span></div><div class="cm-line"> <span class="ͼ19">deletions</span>: <span class="ͼ19">int</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">_count_diff</span><span class="ͼ1e">(</span><span class="ͼ19">current</span><span class="ͼ1e">,</span> <span class="ͼ19">target</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">tuple</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    统计从 current 回退到 target 会带来的行数增减。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ19">cur</span> <span class="ͼ1e">=</span> <span class="ͼ1e">(</span><span class="ͼ19">current</span> <span class="ͼ17">or</span> <span class="ͼ1g">b""</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">decode</span><span class="ͼ1e">(</span><span class="ͼ1g">"utf-8"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"replace"</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">splitlines</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">tgt</span> <span class="ͼ1e">=</span> <span class="ͼ1e">(</span><span class="ͼ19">target</span> <span class="ͼ17">or</span> <span class="ͼ1g">b""</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">decode</span><span class="ͼ1e">(</span><span class="ͼ1g">"utf-8"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"replace"</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">splitlines</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">insertions</span> <span class="ͼ1e">=</span> <span class="ͼ19">deletions</span> <span class="ͼ1e">=</span> <span class="ͼ1d">0</span></div><div class="cm-line"> <span class="ͼ19">matcher</span> <span class="ͼ1e">=</span> <span class="ͼ19">difflib</span><span class="ͼ1e">.</span><span class="ͼ1c">SequenceMatcher</span><span class="ͼ1e">(</span><span class="ͼ17">None</span><span class="ͼ1e">,</span> <span class="ͼ19">cur</span><span class="ͼ1e">,</span> <span class="ͼ19">tgt</span><span class="ͼ1e">,</span> <span class="ͼ19">autojunk</span><span class="ͼ1e">=</span><span class="ͼ17">False</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">tag</span><span class="ͼ1e">,</span> <span class="ͼ19">i1</span><span class="ͼ1e">,</span> <span class="ͼ19">i2</span><span class="ͼ1e">,</span> <span class="ͼ19">j1</span><span class="ͼ1e">,</span> <span class="ͼ19">j2</span> <span class="ͼ17">in</span> <span class="ͼ19">matcher</span><span class="ͼ1e">.</span><span class="ͼ1c">get_opcodes</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">tag</span> <span class="ͼ17">in</span> <span class="ͼ1e">(</span><span class="ͼ1g">"replace"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"delete"</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">deletions</span> <span class="ͼ1e">+=</span> <span class="ͼ19">i2</span> <span class="ͼ1e">-</span> <span class="ͼ19">i1</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">tag</span> <span class="ͼ17">in</span> <span class="ͼ1e">(</span><span class="ͼ1g">"replace"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"insert"</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">insertions</span> <span class="ͼ1e">+=</span> <span class="ͼ19">j2</span> <span class="ͼ1e">-</span> <span class="ͼ19">j1</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">insertions</span><span class="ͼ1e">,</span> <span class="ͼ19">deletions</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">class</span> <span class="ͼ1b">FileHistory</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    会话级的文件检查点存储：版本备份放磁盘，检查点列表存 checkpoints.json。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">__init__</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">session_id</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span> <span class="ͼ1e">=</span> <span class="ͼ19">session</span><span class="ͼ1e">.</span><span class="ͼ1c">project_dir</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> <span class="ͼ1e">/</span> <span class="ͼ1g">"file-history"</span> <span class="ͼ1e">/</span> <span class="ͼ19">session_id</span></div><div class="cm-line"> <span class="ͼ1l"># 检查点列表，从旧到新</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span>: <span class="ͼ19">list</span><span class="ͼ1e">[</span><span class="ͼ19">Checkpoint</span><span class="ͼ1e">]</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ1l"># path -&gt; 各版本的备份文件名列表，下标 i 对应版本 i+1；None 表示该版本文件不存在</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span>: <span class="ͼ19">dict</span><span class="ͼ1e">[</span><span class="ͼ19">str</span><span class="ͼ1e">,</span> <span class="ͼ19">list</span><span class="ͼ1e">]</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span><span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_load</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># —— 记录 ——</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">track_edit</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        工具写文件之前调用：第一次碰这个文件时，把改动前的内容备份成 v1。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ19">path</span> <span class="ͼ1e">=</span> <span class="ͼ19">os</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">.</span><span class="ͼ1c">abspath</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">path</span> <span class="ͼ17">in</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span>:</div><div class="cm-line"> <span class="ͼ18">return</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span><span class="ͼ1e">[</span><span class="ͼ19">path</span><span class="ͼ1e">]</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_backup</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ1d">1</span><span class="ͼ1e">)</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_save</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">make_checkpoint</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">history_index</span>: <span class="ͼ19">int</span><span class="ͼ1e">,</span> <span class="ͼ19">prompt</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        在用户输入时建检查点：给内容有变化的跟踪文件各存一个新版本。</span></div><div class="cm-line"><span class="ͼ1g">        没有跟踪文件时也照样记检查点，回退对话要用它。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ19">backups</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span><span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">names</span> <span class="ͼ17">in</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span><span class="ͼ1e">.</span><span class="ͼ1c">items</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">latest</span> <span class="ͼ1e">=</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">names</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_current</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">)</span> <span class="ͼ1e">!=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_read_version</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">latest</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">names</span><span class="ͼ1e">.</span><span class="ͼ1c">append</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_backup</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">latest</span> <span class="ͼ1e">+</span> <span class="ͼ1d">1</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">backups</span><span class="ͼ1e">[</span><span class="ͼ19">path</span><span class="ͼ1e">]</span> <span class="ͼ1e">=</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">names</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">.</span><span class="ͼ1c">append</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ1c">Checkpoint</span><span class="ͼ1e">(</span><span class="ͼ19">history_index</span><span class="ͼ1e">,</span> <span class="ͼ19">prompt</span><span class="ͼ1e">,</span> <span class="ͼ19">time</span><span class="ͼ1e">.</span><span class="ͼ1c">time</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span> <span class="ͼ19">backups</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_save</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># —— 回退 ——</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">diff_stats</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">cp</span>: <span class="ͼ19">Checkpoint</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">list</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        只读的回退执行计划：每个会被动到的文件一条 FileChange，内容没变的文件不进清单。</span></div><div class="cm-line"><span class="ͼ1g">        这是从当前磁盘状态回到检查点的累计差异。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ19">plan</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">path</span> <span class="ͼ17">in</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span>:</div><div class="cm-line"> <span class="ͼ19">target</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_content_at</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">current</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_current</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">target</span> <span class="ͼ1e">==</span> <span class="ͼ19">current</span>:</div><div class="cm-line"> <span class="ͼ18">continue</span></div><div class="cm-line"> <span class="ͼ19">action</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"delete"</span> <span class="ͼ18">if</span> <span class="ͼ19">target</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span> <span class="ͼ18">else</span> <span class="ͼ1g">"restore"</span></div><div class="cm-line"> <span class="ͼ19">insertions</span><span class="ͼ1e">,</span> <span class="ͼ19">deletions</span> <span class="ͼ1e">=</span> <span class="ͼ1c">_count_diff</span><span class="ͼ1e">(</span><span class="ͼ19">current</span><span class="ͼ1e">,</span> <span class="ͼ19">target</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">plan</span><span class="ͼ1e">.</span><span class="ͼ1c">append</span><span class="ͼ1e">(</span><span class="ͼ1c">FileChange</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">action</span><span class="ͼ1e">,</span> <span class="ͼ19">insertions</span><span class="ͼ1e">,</span> <span class="ͼ19">deletions</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">plan</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">turn_stats</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">cp</span>: <span class="ͼ19">Checkpoint</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">list</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        该检查点开启的那一轮对话产生的文件改动：和下一个检查点比较，</span></div><div class="cm-line"><span class="ͼ1g">        最新的检查点则和当前磁盘状态比较。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ19">index</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">.</span><span class="ͼ1c">index</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">nxt</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">[</span><span class="ͼ19">index</span> <span class="ͼ1e">+</span> <span class="ͼ1d">1</span><span class="ͼ1e">]</span> <span class="ͼ18">if</span> <span class="ͼ19">index</span> <span class="ͼ1e">+</span> <span class="ͼ1d">1</span> <span class="ͼ1e">&lt;</span> <span class="ͼ1c">len</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">)</span> <span class="ͼ18">else</span> <span class="ͼ17">None</span></div><div class="cm-line"> <span class="ͼ19">changes</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">path</span> <span class="ͼ17">in</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span>:</div><div class="cm-line"> <span class="ͼ19">before</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_content_at</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">after</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_content_at</span><span class="ͼ1e">(</span><span class="ͼ19">nxt</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span><span class="ͼ1e">)</span> <span class="ͼ18">if</span> <span class="ͼ19">nxt</span> <span class="ͼ18">else</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_current</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">before</span> <span class="ͼ1e">==</span> <span class="ͼ19">after</span>:</div><div class="cm-line"> <span class="ͼ18">continue</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">before</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ19">action</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"create"</span></div><div class="cm-line"> <span class="ͼ18">elif</span> <span class="ͼ19">after</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ19">action</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"delete"</span></div><div class="cm-line"> <span class="ͼ18">else</span>:</div><div class="cm-line"> <span class="ͼ19">action</span> <span class="ͼ1e">=</span> <span class="ͼ1g">"edit"</span></div><div class="cm-line"> <span class="ͼ19">insertions</span><span class="ͼ1e">,</span> <span class="ͼ19">deletions</span> <span class="ͼ1e">=</span> <span class="ͼ1c">_count_diff</span><span class="ͼ1e">(</span><span class="ͼ19">before</span><span class="ͼ1e">,</span> <span class="ͼ19">after</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">changes</span><span class="ͼ1e">.</span><span class="ͼ1c">append</span><span class="ͼ1e">(</span><span class="ͼ1c">FileChange</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">action</span><span class="ͼ1e">,</span> <span class="ͼ19">insertions</span><span class="ͼ1e">,</span> <span class="ͼ19">deletions</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">changes</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">rewind_files</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">cp</span>: <span class="ͼ19">Checkpoint</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">list</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        把执行计划应用到磁盘，返回实际执行的 FileChange 清单。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ19">plan</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">diff_stats</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">for</span> <span class="ͼ19">change</span> <span class="ͼ17">in</span> <span class="ͼ19">plan</span>:</div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ19">change</span><span class="ͼ1e">.</span><span class="ͼ19">action</span> <span class="ͼ1e">==</span> <span class="ͼ1g">"delete"</span>:</div><div class="cm-line"> <span class="ͼ19">os</span><span class="ͼ1e">.</span><span class="ͼ1c">remove</span><span class="ͼ1e">(</span><span class="ͼ19">change</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">else</span>:</div><div class="cm-line"> <span class="ͼ1l"># copy2 连文件权限一起从备份带回来</span></div><div class="cm-line"> <span class="ͼ19">version</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_target_version</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">,</span> <span class="ͼ19">change</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">name</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span><span class="ͼ1e">[</span><span class="ͼ19">change</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">]</span><span class="ͼ1e">[</span><span class="ͼ19">version</span> <span class="ͼ1e">-</span> <span class="ͼ1d">1</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">shutil</span><span class="ͼ1e">.</span><span class="ͼ1c">copy2</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span> <span class="ͼ1e">/</span> <span class="ͼ19">name</span><span class="ͼ1e">,</span> <span class="ͼ19">change</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">plan</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">drop_from</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">cp</span>: <span class="ͼ19">Checkpoint</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        对话回退之后，从这个检查点起的所有检查点都指向已不存在的消息，整段丢弃。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">[</span>: <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">.</span><span class="ͼ1c">index</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">)</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_save</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># —— 内部辅助 ——</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_target_version</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">cp</span>: <span class="ͼ19">Checkpoint</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">int</span>:</div><div class="cm-line"> <span class="ͼ1l"># 检查点里没记过这个文件，说明它在检查点之后才被首次改动，回退到 v1</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">cp</span><span class="ͼ1e">.</span><span class="ͼ19">backups</span><span class="ͼ1e">.</span><span class="ͼ1c">get</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ1d">1</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_content_at</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">cp</span>: <span class="ͼ19">Checkpoint</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1l"># 某文件在检查点时刻的内容，None 表示当时不存在</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_read_version</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ1c">_target_version</span><span class="ͼ1e">(</span><span class="ͼ19">cp</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_backup</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span> <span class="ͼ19">version</span>: <span class="ͼ19">int</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">        把文件当前内容拷进备份目录，返回备份文件名；文件不存在时返回 None。</span></div><div class="cm-line"><span class="ͼ1g">        """</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">os</span><span class="ͼ1e">.</span><span class="ͼ19">path</span><span class="ͼ1e">.</span><span class="ͼ1c">exists</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ17">None</span></div><div class="cm-line"> <span class="ͼ19">digest</span> <span class="ͼ1e">=</span> <span class="ͼ19">hashlib</span><span class="ͼ1e">.</span><span class="ͼ1c">sha256</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">.</span><span class="ͼ1c">encode</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">hexdigest</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span><span class="ͼ1e">[</span>:<span class="ͼ1d">16</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">name</span> <span class="ͼ1e">=</span> <span class="ͼ1g">f"</span><span class="ͼ1e">{</span><span class="ͼ19">digest</span><span class="ͼ1e">}</span><span class="ͼ1g">@v</span><span class="ͼ1e">{</span><span class="ͼ19">version</span><span class="ͼ1e">}</span><span class="ͼ1g">"</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span><span class="ͼ1e">.</span><span class="ͼ1c">mkdir</span><span class="ͼ1e">(</span><span class="ͼ19">parents</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">,</span> <span class="ͼ19">exist_ok</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">shutil</span><span class="ͼ1e">.</span><span class="ͼ1c">copy2</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">,</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span> <span class="ͼ1e">/</span> <span class="ͼ19">name</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">name</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_read_version</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span>: <span class="ͼ19">str</span><span class="ͼ1e">,</span> <span class="ͼ19">version</span>: <span class="ͼ19">int</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1l"># 读某个版本的备份内容；统一用 bytes，非文本文件也不出错</span></div><div class="cm-line"> <span class="ͼ19">name</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span><span class="ͼ1e">[</span><span class="ͼ19">path</span><span class="ͼ1e">]</span><span class="ͼ1e">[</span><span class="ͼ19">version</span> <span class="ͼ1e">-</span> <span class="ͼ1d">1</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ17">None</span> <span class="ͼ18">if</span> <span class="ͼ19">name</span> <span class="ͼ17">is</span> <span class="ͼ17">None</span> <span class="ͼ18">else</span> <span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span> <span class="ͼ1e">/</span> <span class="ͼ19">name</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">read_bytes</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_current</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">,</span> <span class="ͼ19">path</span>: <span class="ͼ19">str</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ18">try</span>:</div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1c">Path</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">read_bytes</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">except</span> <span class="ͼ19">FileNotFoundError</span>:</div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ17">None</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l"># —— 持久化 ——</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_save</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span><span class="ͼ1e">.</span><span class="ͼ1c">mkdir</span><span class="ͼ1e">(</span><span class="ͼ19">parents</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">,</span> <span class="ͼ19">exist_ok</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">data</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span></div><div class="cm-line"> <span class="ͼ1g">"checkpoints"</span>: <span class="ͼ1e">[</span><span class="ͼ1c">asdict</span><span class="ͼ1e">(</span><span class="ͼ19">s</span><span class="ͼ1e">)</span> <span class="ͼ18">for</span> <span class="ͼ19">s</span> <span class="ͼ17">in</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span><span class="ͼ1e">]</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"versions"</span>: <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1e">}</span></div><div class="cm-line"> <span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span> <span class="ͼ1e">/</span> <span class="ͼ1g">"checkpoints.json"</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">write_text</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">json</span><span class="ͼ1e">.</span><span class="ͼ1c">dumps</span><span class="ͼ1e">(</span><span class="ͼ19">data</span><span class="ͼ1e">,</span> <span class="ͼ19">ensure_ascii</span><span class="ͼ1e">=</span><span class="ͼ17">False</span><span class="ͼ1e">,</span> <span class="ͼ19">indent</span><span class="ͼ1e">=</span><span class="ͼ1d">2</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span> <span class="ͼ19">encoding</span><span class="ͼ1e">=</span><span class="ͼ1g">"utf-8"</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ17">def</span> <span class="ͼ1c">_load</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ17">None</span>:</div><div class="cm-line"> <span class="ͼ1l"># 恢复会话时从 checkpoints.json 重建检查点；新会话没有这个文件，从空白开始</span></div><div class="cm-line"> <span class="ͼ19">path</span> <span class="ͼ1e">=</span> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">dir</span> <span class="ͼ1e">/</span> <span class="ͼ1g">"checkpoints.json"</span></div><div class="cm-line"> <span class="ͼ18">if</span> <span class="ͼ17">not</span> <span class="ͼ19">path</span><span class="ͼ1e">.</span><span class="ͼ1c">exists</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ18">return</span></div><div class="cm-line"> <span class="ͼ19">data</span> <span class="ͼ1e">=</span> <span class="ͼ19">json</span><span class="ͼ1e">.</span><span class="ͼ1c">loads</span><span class="ͼ1e">(</span><span class="ͼ19">path</span><span class="ͼ1e">.</span><span class="ͼ1c">read_text</span><span class="ͼ1e">(</span><span class="ͼ19">encoding</span><span class="ͼ1e">=</span><span class="ͼ1g">"utf-8"</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">checkpoints</span> <span class="ͼ1e">=</span> <span class="ͼ1e">[</span><span class="ͼ1c">Checkpoint</span><span class="ͼ1e">(</span><span class="ͼ17">**</span><span class="ͼ19">s</span><span class="ͼ1e">)</span> <span class="ͼ18">for</span> <span class="ͼ19">s</span> <span class="ͼ17">in</span> <span class="ͼ19">data</span><span class="ͼ1e">[</span><span class="ͼ1g">"checkpoints"</span><span class="ͼ1e">]</span><span class="ͼ1e">]</span></div><div class="cm-line"> <span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">versions</span> <span class="ͼ1e">=</span> <span class="ͼ19">data</span><span class="ͼ1e">[</span><span class="ͼ1g">"versions"</span><span class="ͼ1e">]</span></div><div class="cm-line"><br/></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动：

```
export API_KEY="你的 DeepSeek API Key"
python main.py
```

先演示一遍效果。让 Agent 给一个 `app.py` 加日志功能，它改了两个文件：

运行一下代码你后悔了，感觉一个 print 够了，不想引入 loguru 日志库。那你可以输入 `/rewind`：

只有一个检查点，因为你只发过一次输入，同时告诉你这轮改了 2 个文件，加了 18 行、删了 2 行，回车确认：

选「对话和代码都回退」，两个文件就会被还原到最初的样子，没有引入 loguru 日志库。

为了实现 `/rewind` 命令，这次新增和修改了这些代码：

```
coding-agent-rewind/
├── file_history.py       # ← 新增：文件版本历史 + 检查点
├── agent/
│   ├── deps.py           # ← 改动：往依赖里加 file_history
│   └── tools/
│       └── file.py       # ← 改动：edit_file / write_file 写盘前 track_edit
├── session.py            # ← 改动：新增 rewrite_messages 用于回退后整体重写
├── main.py               # ← 改动：发送用户消息前，创建文件检查点
└── ui/
    └── commands.py       # ← 改动：新增 /rewind 命令
```

## 回退对话

对话历史存在 `state.history` 里，是一个从旧到新排好的消息列表，回退到某个位置，本质就是把这个列表截断：

```
state.history = state.history[: cp.history_index]
```

之后 Agent 再跑一轮，发给模型的 `message_history` 就少了后面那截，模型自然「忘了」被截掉的对话。

每条新的用户输入进来的时候，可以（此刻 `state.history` 的长度）存下来，顺带把用户输入的原文也存一份，我们称之为**检查点（checkpoint）**：

```
async def on_submit(user_input):
    # 前面处理完 / 开头的命令...

    # 此刻 @ 引用和记忆召回还没注入，len(history) 就是干净的回退索引
    state.file_history.make_checkpoint(len(state.history), user_input)

    # 之后才是 @ 引用注入、记忆召回、Agent 循环
    inject_at_mentions(user_input, state)
    ...
```

检查点后面讲回退文件时还有更大的用场，只需要用到目标消息的索引 `history_index`：

```
# 让用户选择回退到哪个检查点
cp = cps[picked]

if channel in ("both", "conversation"):
    # 先截断内存里的对话历史
    state.history = state.history[: cp.history_index]
    # 还要截断会话文件中的内容
    session.rewrite_messages(state.session_id, state.history)
    # 被截掉的对话对应的检查点不再有意义，丢弃
    fh.drop_from(cp)
    # 把被回退的那条输入回填到输入框，用户不用重新再敲一遍
    state.pending_input = cp.prompt
```

`rewrite_messages` 方法会覆盖重写整个 jsonl 会话文件。[持久化聊天记录](https://labuladong.online/zh/ai-coding/coding-agent/resume/) 里的 `append_messages` 是往 jsonl 追加，回退时不能追加，只能拿内存里的历史整个覆盖一次。

`drop_from` 把这个检查点（含它自己）以及之后的检查点一并丢掉，因为它们关联的用户消息已经不在了，需要清理掉。否则下一次 rewind 可能指向一段不存在的会话历史。

一共不到 10 行代码，就完成了会话回退的功能，真正麻烦的是文件回退功能的实现。

## 回退文件的两种思路

Agent 干活的过程中记点什么，才够把文件恢复到任意一个历史时间点？主要有两种方案。

**记操作**是把每次改文件的动作记下来：改了哪个文件、从什么改成了什么。回退时倒着把这些动作反向执行一遍，它们造成的影响就被抵消了。

**记状态**是每次改文件之前，先把这个文件整个复制一份备份起来。回退时不用管中间发生过什么，直接把当时那份备份恢复回去就行。

**我们最后用的是「记状态」这套方案**。说实话这办法有点笨，同一个文件被改十次，岂不是就要存 10 份备份？

是的，但这就是最可靠的方案，下面我们来探讨一下「记操作」和「记状态」的具体思路，以及为什么「记操作」的方案不能满足我们回退文件的需求。

### undo log 思路

「记操作」这条路不是我们拍脑袋想出来的，数据库回滚事务用的就是它，叫 **undo log**。

事务每改一行数据之前，先往日志里记一条「怎么把这次改动撤销掉」：

比如更新一行数据就先记下它的旧值，插入一行数据就先记下如何删除这一行，删除一行数据就先记下如何插入这一行。事务要回滚时，把这些日志倒着执行一遍，数据就回到事务开始前的样子。

它的精髓是**不存数据本身，只存怎么把改动倒回去**，所以特别省地方。

搬到我们这个场景，似乎也顺理成章：前文 [可靠的文件编辑工具](https://labuladong.online/zh/ai-coding/coding-agent/file-edit/) 介绍过，`edit_file` 的参数就是一个 `old_string` 和一个 `new_string`，正着用是把旧串换成新串，那撤销不就是反过来，把新串换回旧串吗？

只要把每次编辑的参数按顺序记下来，回退时倒着反向应用一遍，文件自然就回去了，一份备份都不用存。

但这个思路有几个问题解决不了：

**第一个问题是 `write_file` 根本没有逆操作**。`edit_file` 确实自带一对新旧串，但 `write_file` 的参数只有文件路径和新内容，它是直接覆盖掉文件旧内容的。

想撤销它，就必须在写之前把旧内容记下来，但这就已经接近文件备份的思路了。

**第二个问题是它很容易失败**。反向应用「新串换回旧串」有个隐含前提：文件里那段新串还原封不动地待在那儿。

可这个前提经常不成立。比如 Agent 可能跑了个文件 format 的工具，缩进、引号全变了；某一轮编辑可能又动了同一片区域，那段新串已经不完整存在了。

一旦匹配不上，你只有两个选择，报错停下或者跳过这一处。两个都比不回退更糟，文件会停在半新半旧的状态，用户完全不知道自己手里现在是个什么东西。

**第三个问题是 `edit_file` 工具的 `replace_all` 逆操作有歧义**。

比方说 `edit_file(path, old, new, replace_all=True)` 工具把 5 处旧字符串 `AAA` 换成了新字符串 `BBB`。但文件在替换之前可能本来就有 2 处 `BBB`，导致替换完成后文件中共有 7 处 `BBB`。

那么在反向回退的时候，你怎么操作？如果你把所有 `BBB` 都替换成 `AAA`，那就犯了大错，把不该修改的内容改坏了。要正确回退，就得记住到底哪几个位置被改过，这又变得很复杂。

**第四个问题是回退操作步骤多，易出错**。

如果中间有 30 次编辑，就得倒着应用 30 次，任何一步出问题都前功尽弃。大量的字符串匹配和替换，不仅容易出错，性能上也是个问题。

综上，这种记操作、倒放操作的思路非常复杂、容易出错，根本无法可靠地回退文件内容。

### 文件备份思路

上面列出的几个问题，本质在于：Agent 干活的环境很复杂，用户可能会修改文件，shell 命令可能会修改文件，其他 Agent 也可能修改文件。

文件备份思路换来的是**无条件成功**。中间发生过什么都无所谓，我们基于当时的备份，一定能把文件还原到当初的样子，不存在匹配不上、只回退了一半这种情况。回退跨多少轮对话也不影响，直接跳到目标状态，不用逐个重放。

至于多占的那点磁盘，源码文件普遍就几 KB 到几十 KB，哪怕存几百份备份，也不会占据很大的磁盘空间。

不过备份的思路也有局限性：

**只有走 `edit_file` / `write_file` 的改动才会触发记录文件备份**。其他操作，例如 `git checkout, rm` 这种 shell 命令、代码格式化工具，还有用户手动修改的文件，并没有被追踪，回退时自然也不会回退这些文件的修改。

如果非要把这些修改也纳进来，就得在每次项目文件被修改时都存一次备份，那样代价太大，显然不适合 Coding Agent 来做，Git 是更合适的工具。

## 回退文件的流程

所有要记的东西都躺在一个 `file-history` 目录里，一个会话对应一个目录。

假设在 `/Users/you/demo` 目录中有 `app.py, config.py` 两个文件，你在这个项目中让 Agent 修改文件，就会产生类似这样的 `file-history` 目录：

```
~/.my-claude-code/projects/-Users-you-demo/file-history/<session_id>/
├── checkpoints.json       # 版本表 + 检查点表
├── f96edbb3205fdb54@v1    # 备份：app.py 的第 1 版
├── f96edbb3205fdb54@v2    # 备份：app.py 的第 2 版
└── 4767732f942e8deb@v1    # 备份：config.py 的第 1 版
```

目录里只有两类东西，一类是文件的备份，一类是检查点 `checkpoints.json`。

**备份就是普通的文件拷贝**，Agent 每次改动某个文件之前就创建一个该文件内容的备份，并编上递增的版本号 v1、v2、v3 等等。

备份的文件名是「源文件绝对路径的 sha256 取前 16 位 + `@` + 版本号」。用 hash 把文件的绝对路径压成一个扁平的名字，备份目录里就不用重建项目的目录结构，不同目录下的同名文件也不会撞车。

**`checkpoints.json` 里不存任何文件内容，只有两张表**。

第一张是**版本表**，记录「哪个文件有哪些备份」，类似这样：

```
"versions": {
  "/Users/you/demo/app.py": ["f96edbb3205fdb54@v1", "f96edbb3205fdb54@v2"],
  "/Users/you/demo/config.py": ["4767732f942e8deb@v1"]
}
```

其中 key 是文件的绝对路径，value 是个列表，记录该文件的所有备份版本。有了这个列表，就能快速查询「文件 app.py 的第 2 版」在磁盘上具体对应哪个备份文件。

第二张是**检查点表**，记录「某一刻的状态」，类似这样：

```
"checkpoints": [
  {
    "history_index": 6,
    "prompt": "给 app.py 加个日志功能...",
    "timestamp": 1784592013,
    "backups": {"/Users/you/demo/app.py": 2, "/Users/you/demo/config.py": 1}
  }
]
```

每次用户输入都会创建一个检查点，从旧到新排。

`history_index` 是用户消息所在的索引，回退对话时会用它；`backups` 就是个「文件路径 -> 版本号」的字典，回退文件内容时要用它。

到这里，你应该能猜到回退操作的流程了。例如我想回退到 `history_index = 6` 时的文件内容，就可以：

1. 去 `checkpoints` 中寻找 `history_index = 6` 的检查点。
2. 查看这个检查点的 `backups` 字段，发现 `app.py` 对应的备份版本为 2，`config.py` 对应的备份版本为 1
3. 去 `versions` 中查询，获取到对应版本的文件备份
4. 将文件内容恢复到对应版本

## 代码实现

到这里回退文件的逻辑已经完整了，剩下就是翻译成 Python。实现都在新增的 `file_history.py` 里，围绕一个 展开：

```
class FileHistory:
    def __init__(self, session_id: str):
        self.dir = session.project_dir() / "file-history" / session_id
        # 检查点列表，从旧到新
        self.checkpoints: list[Checkpoint] = []
        # path -> 各版本的备份文件名，下标 i 对应版本 i+1，None 表示该版本文件不存在
        self.versions: dict[str, list] = {}
        self._load()
```

`checkpoints` 和 `versions` 字段就是前面介绍的那两张表，每次变动都由 `_save()` 覆写成备份目录里的 `checkpoints.json`。

### 修改文件时写入 `versions`

当 Agent 第一次要修改某个文件时，把它当前的内容备份成 v1：

```
def track_edit(self, path: str) -> None:
    path = os.path.abspath(path)
    if path in self.versions:
        return
    # 第一次修改这个文件时，把改动前的内容备份成 v1
    self.versions[path] = [self._backup(path, 1)]
    self._save()
```

`_backup` 方法会把文件当前内容拷进 `~/.my-claude-code/projects/<项目>/file-history/<session_id>/` 目录：

```
def _backup(self, path: str, version: int):
    if not os.path.exists(path):
        return None
    # 生成文件名
    digest = hashlib.sha256(path.encode()).hexdigest()[:16]
    name = f"{digest}@v{version}"
    self.dir.mkdir(parents=True, exist_ok=True)
    # 复制文件
    shutil.copy2(path, self.dir / name)
    return name
```

那 `track_edit` 具体在哪里被调用？答案是**在文件写盘之前**。以 为例：

```
def edit_file(ctx, path, old_string, new_string, replace_all=False):
    # 前面是各种写文件的校验
    # ...

    # 写盘之前创建文件追踪
    if ctx.deps.file_history:
        ctx.deps.file_history.track_edit(path)

    # 然后执行真正的写入
    with open(path, "w", encoding="utf-8") as f:
        f.write(updated)
```

> 重要 注意 track_edit 方法的作用是将某个文件写入 versions 表并创建 v1 版本的备份， 这意味着开始对这个文件进行版本管理 。下面讲解的 checkpoint 检查点逻辑会在每次该文件被修改时，创建新的文件备份。 对于没有被 edit_file / write_file 修改过的文件，不会被写入 versions 表，也就不会被纳入版本管理。

### 每次用户对话创建 `checkpoint`

在用户输入进来时，都会创建新的检查点。

同时，要对存在 `versions` 表中的文件进行内容比对，如果发现内容有变化，就要创建新的文件备份：

```
def make_checkpoint(self, history_index: int, prompt: str) -> None:
    backups = {}
    # 检查所有 versions 中追踪的文件，看是否有变化
    for path, names in self.versions.items():
        latest = len(names)
        if self._current(path) != self._read_version(path, latest):
            # 如果有变化，创建一个新版本的备份，用于回退文件内容
            names.append(self._backup(path, latest + 1))
        backups[path] = len(names)
    
    # 创建一个检查点，记录用户消息的 Prompt 和索引，用于回退会话
    self.checkpoints.append(
        Checkpoint(history_index, prompt, time.time(), backups)
    )
    self._save()
```

仅当 `versions` 中追踪的文件发生改变时，`_backup` 方法才会调用创建新的文件备份。

同时，检查点还会记录用户会话的 `history_index`，方便回退会话。

### 按检查点恢复

当用户要回退到某个历史会话时，就需要拿到目标检查点，并把每个文件回退到那一刻的版本：

```
def rewind_files(self, cp: Checkpoint) -> list:
    plan = self.diff_stats(cp)
    for change in plan:
        if change.action == "delete":
            os.remove(change.path)
        else:
            # 获取到需要回退到的备份版本
            version = self._target_version(cp, change.path)
            # 获取目标备份的文件名
            name = self.versions[change.path][version - 1]
            # 直接将备份文件的内容复制过去，就完成了回退
            shutil.copy2(self.dir / name, change.path)
    return plan
```

回退逻辑在 else 分支，找到备份文件后直接复制备份文件的内容，即可完成回退。

算出「要动哪些文件」的是 ，它把 `versions` 里追踪过的每个文件都拿出来，用当前磁盘内容和检查点时刻的内容比一比：

```
def diff_stats(self, cp: Checkpoint) -> list:
    plan = []
    for path in self.versions:
        # 该文件在检查点那一刻的内容，None 表示当时还不存在
        target = self._content_at(cp, path)
        # 该文件当前磁盘上的内容
        current = self._current(path)
        if target == current:
            continue
        # target 为空代表该文件需要删除
        action = "delete" if target is None else "restore"
        # insertions, deletions 是增删的行数，主要用于前端给用户展示
        insertions, deletions = _count_diff(current, target)
        plan.append(FileChange(path, action, insertions, deletions))
    return plan
```

产出的 plan 是一个 `FileChange` 列表，每条记着文件路径、要做的动作。

`insertions / deletions` 用 `difflib` 按行比出来，纯粹是给用户看的。就是 UI 里那句「代码将恢复 +2 -18（2 个文件）」，就是把这份 plan 汇总出来的。

所以 `diff_stats` 是只读的：先算一份计划给用户确认，用户点了确认，`rewind_files` 再照着这份计划回退文件内容。

## 总结

到这里，`/rewind` 功能就完成了，简单总结下核心原理。

回退对话只做两件小事：截断内存历史、重写 jsonl 会话文件；回退文件比较复杂，我们通过对编辑过的文件建立 `versions` 备份机制，达到恢复文件内容的目的。

最后可以思考下：**假设 Claude Code 在一个项目中修改文件时，你也同时在这个项目中修改文件，那么如果在 Claude Code 中使用 `/rewind` 命令回退会话和代码，请问你的修改会被一同撤消掉吗**？

我就遇到过这种场景，答案是有些时候会，有些时候不会。学习了这篇文章讲解的文件追踪和备份机制后，你应该了解其中的原因了：

如果你和 Agent 修改了同一个文件，Agent 内部就会追踪这个文件的改动；假设你修改文件的时间是 `A`，那么 rewind 到时间 `A` 之前的会话，你的改动就会被一并覆盖为旧的文件备份。

反过来，如果你修改的文件没有被 Agent 改动过，那么 Agent 内部就不会对这个文件创建备份，无论怎么 rewind 都不会撤销你的改动。
