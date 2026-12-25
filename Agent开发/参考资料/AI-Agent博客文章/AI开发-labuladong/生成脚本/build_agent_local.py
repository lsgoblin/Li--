from pathlib import Path
import re
import markdown

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "文章"
BASE_CSS = re.search(
    r"<style>\n(.*?)\n</style>",
    (CONTENT / "动手实现一个 AI 聊天机器人.html").read_text(encoding="utf-8"),
    re.S,
).group(1)

CHUNK_LAB = r'''<section class="study-lab" id="chunk-lab">
<div class="lab-head"><div><b>Chunking Playground</b><span class="offline">离线演示</span></div><button id="chunk-reset" class="secondary">恢复示例</button></div>
<div class="lab-body"><div class="lab-controls"><label>待切分文本<textarea id="chunk-source" rows="7">向量检索适合查找自然语言资料。每个资料片段需要保留来源信息，方便回答时引用。切分时优先保留句子和段落边界。相邻片段可共享少量上下文，降低信息遗漏。代码块和表格通常要作为整体处理。</textarea></label>
<label>目标长度 <b><span id="chunk-size-value">100</span> 字符</b><input id="chunk-size" type="range" min="50" max="220" value="100"></label>
<label>重叠 <b><span id="chunk-overlap-value">24</span> 字符</b><input id="chunk-overlap" type="range" min="0" max="80" value="24"></label>
<button id="split-text" class="primary">切分文本</button></div><div class="lab-output"><div class="lab-stats"><span id="chunk-count">等待切分</span><span id="chunk-note">优先按句子边界分块</span></div><div id="chunk-results" class="chunk-results"><div class="lab-empty">调整长度与 overlap，然后切分查看边界。</div></div></div></div>
</section>'''

DECISION_LAB = r'''<section class="study-lab" id="retrieval-decision-lab">
<div class="lab-head"><div><b>检索方式选择器</b><span class="offline">经验建议</span></div></div>
<div class="decision-grid"><div class="decision-controls">
<label>资料类型<select id="decision-kind"><option value="docs">自然语言文档</option><option value="code">代码仓库</option></select></label>
<label>资料规模<select id="decision-size"><option value="small">少量资料</option><option value="large">大量资料</option></select></label>
<label>更新频率<select id="decision-freshness"><option value="stable">相对稳定</option><option value="live">频繁变化</option></select></label>
<label>是否需要来源引用<select id="decision-cite"><option value="yes">需要可追溯引用</option><option value="no">不需要引用</option></select></label>
<label>问题类型<select id="decision-query"><option value="semantic">自然语言概念问题</option><option value="symbol">查找精确名称或符号</option><option value="multi">需要综合多份资料</option></select></label>
</div><div class="decision-result"><small>建议从这里开始</small><h3 id="decision-title">RAG 检索</h3><p id="decision-copy">大量、相对稳定的自然语言资料适合用 RAG 检索候选片段，并带上来源。</p><div id="decision-flow" class="decision-flow">问题 → 语义检索 → 引用片段 → 模型回答</div></div></div>
</section>'''

AGENT_LAB = r'''<section class="study-lab" id="agent-lab">
<div class="lab-head"><div><b>Agent Loop Playground</b><span class="offline">仅内存模拟</span></div><button id="agent-reset" class="secondary">重置</button></div>
<div class="agent-controls"><label>选择任务<select id="agent-task"><option value="repair">修复内存中的加法 bug 并验证</option><option value="create">创建斐波那契脚本并验证 n=10</option></select></label><button id="agent-step" class="secondary">执行一步</button><button id="agent-run" class="primary">运行完整流程</button></div>
<div class="agent-grid"><div><div class="lab-stats"><span id="agent-status">等待运行</span><span id="agent-rounds">0 轮</span></div><div id="agent-timeline" class="agent-timeline"><div class="lab-empty">运行后查看模型决策、工具调用和返回结果。</div></div></div>
<aside class="agent-side"><h4>模拟工作区</h4><div id="agent-files" class="agent-files"></div><h4>上下文记录</h4><pre id="agent-context">system: 你是一个编程助手。仅使用页面内的模拟工具。</pre><p class="note">文件只存在于本页内存。不会读取本地文件，也不会执行 shell 命令或连接模型 API。</p></aside></div>
</section>'''

STYLE = r'''
.study-lab{margin:24px 0 34px;border:1px solid #d8dde5;border-radius:10px;background:#fff;box-shadow:0 4px 14px #1018280b;overflow:hidden;font:13px/1.55 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif}.lab-head{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#f8fafc;border-bottom:1px solid var(--line)}.lab-head b{font-size:12px}.offline{font-size:10px;margin-left:9px;padding:2px 7px;border-radius:999px;background:#ecfdf3;color:#027a48}.secondary,.lab-controls button,.agent-controls button{border:1px solid #d0d5dd;background:#fff;border-radius:6px;padding:7px 10px;font-size:11px;color:#475467}.study-lab .primary{font-size:11px}.lab-body{display:grid;grid-template-columns:minmax(230px,.85fr) minmax(0,1.15fr)}.lab-controls{padding:14px;border-right:1px solid var(--line);background:#fcfcfd}.lab-controls label,.decision-controls label,.agent-controls label{display:block;font-size:11px;color:#475467;margin-bottom:12px}.lab-controls label b{float:right;color:#344054}.lab-controls textarea{display:block;width:100%;margin-top:5px;border:1px solid #d0d5dd;border-radius:6px;padding:8px;font:11px/1.6 system-ui;resize:vertical}.lab-controls input[type=range]{display:block;width:100%;margin-top:5px}.lab-controls button{width:100%;background:#1677ff;border:0;color:#fff}.lab-output{padding:14px;min-width:0}.lab-stats{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--line);padding:2px 0 9px;margin-bottom:8px;color:#667085;font-size:10px}.chunk-card{border:1px solid #e4e7ec;border-radius:7px;padding:9px;margin:8px 0;background:#fff}.chunk-card header{display:flex;justify-content:space-between;color:#667085;font-size:9px;margin-bottom:5px}.chunk-card p{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;color:#344054;font-size:10px;line-height:1.65}.chunk-overlap{border-top:1px dashed #b2ddff;margin-top:7px;padding-top:5px;color:#175cd3;font-size:9px}.lab-empty{padding:28px 10px;text-align:center;color:#98a2b3;font-size:11px}.decision-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:16px}.decision-controls select,.agent-controls select{display:block;width:100%;margin-top:5px;padding:7px;border:1px solid #d0d5dd;border-radius:6px;background:#fff;font-size:11px;color:#344054}.decision-result{padding:18px;border:1px solid #dbeafe;border-radius:8px;background:#f8fbff;align-self:stretch}.decision-result small{color:#667085;font-size:10px}.decision-result h3{margin:5px 0;font-size:18px;color:#175cd3}.decision-result p{font-size:11px;line-height:1.7;color:#475467}.decision-flow{padding:9px;border-radius:6px;background:#fff;border:1px solid #dbeafe;color:#344054;font-size:10px}.agent-controls{display:flex;align-items:end;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line);flex-wrap:wrap}.agent-controls label{flex:1;min-width:220px;margin:0}.agent-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(230px,.85fr)}.agent-grid>div{padding:12px 14px}.agent-side{padding:12px 14px;border-left:1px solid var(--line);background:#fcfcfd}.agent-side h4{font-size:11px;margin:5px 0 8px}.agent-files{border:1px solid #e4e7ec;border-radius:7px;background:#fff;margin-bottom:14px}.agent-file{padding:8px;border-bottom:1px solid #f0f2f5}.agent-file:last-child{border:0}.agent-file b{font-size:10px}.agent-file pre{white-space:pre-wrap;word-break:break-word;margin:5px 0 0;color:#475467;font:9px/1.5 ui-monospace,monospace}.agent-timeline{max-height:540px;overflow:auto}.agent-event{border:1px solid #e4e7ec;border-radius:7px;margin:8px 0;padding:9px;background:#fff}.agent-event .event-type{font-size:9px;color:#667085;text-transform:uppercase}.agent-event p{font-size:10px;line-height:1.65;margin:5px 0 0;white-space:pre-wrap}.agent-event.tool{background:#f5f3ff;border-color:#ddd6fe}.agent-event.result{background:#f8fafc}.agent-side>pre{max-height:210px;overflow:auto;white-space:pre-wrap;word-break:break-word;background:white;border:1px solid #e4e7ec;border-radius:6px;padding:8px;font:9px/1.5 ui-monospace,monospace}.study-lab .note{font-size:9px;line-height:1.6;color:#98a2b3}
@media(max-width:760px){.lab-body,.decision-grid,.agent-grid{grid-template-columns:1fr}.lab-controls{border-right:0;border-bottom:1px solid var(--line)}.agent-side{border-left:0;border-top:1px solid var(--line)}.agent-controls label{min-width:100%}}
'''

SCRIPT = r'''<script>
(()=>{
 const headings=[...document.querySelectorAll('.article h2,.article h3')],toc=document.querySelector('#toc'),left=document.querySelector('#left-sections');
 headings.forEach(h=>{const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;toc.append(a);left.append(a.cloneNode(true))});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)toc.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-15% 0px -75%'});headings.forEach(h=>observer.observe(h));
 const source=document.querySelector('#chunk-source');
 if(source){const initial=source.value,size=document.querySelector('#chunk-size'),overlap=document.querySelector('#chunk-overlap');const split=()=>{const limit=+size.value,ov=+overlap.value;document.querySelector('#chunk-size-value').textContent=limit;document.querySelector('#chunk-overlap-value').textContent=ov;let sentences=source.value.split(/(?<=[。！？.!?])\s*|\n+/).map(x=>x.trim()).filter(Boolean);let parts=[];for(let s of sentences){while(s.length>limit){parts.push(s.slice(0,limit));s=s.slice(limit)}if(s)parts.push(s)}let groups=[],current='';for(const part of parts){if(current&&current.length+part.length+1>limit){groups.push(current);let tail='';for(const sentence of current.split(/(?<=[。！？.!?])\s*/).filter(Boolean).reverse()){if(tail.length+sentence.length>ov)break;tail=sentence+tail}current=tail?tail+part:part}else current+=(current?'':'')+(current&& !current.endsWith(part)?'':'') ; if(!current)current=part;else if(!current.endsWith(part))current+=part}if(current)groups.push(current);const out=document.querySelector('#chunk-results');out.replaceChildren();document.querySelector('#chunk-count').textContent=`${groups.length} 个片段 · ${source.value.length} 字符`;document.querySelector('#chunk-note').textContent=`目标 ${limit} 字符，overlap ${ov} 字符`;groups.forEach((text,i)=>{const card=document.createElement('article');card.className='chunk-card';const head=document.createElement('header');head.innerHTML=`<span>Chunk ${i+1}</span><span>${text.length} 字符</span>`;const p=document.createElement('p');p.textContent=text;card.append(head,p);if(i&&ov){const note=document.createElement('div');note.className='chunk-overlap';note.textContent='相邻块允许保留少量上下文；此简化示例优先保留完整句子。';card.append(note)}out.append(card)})};document.querySelector('#split-text').onclick=split;size.oninput=()=>document.querySelector('#chunk-size-value').textContent=size.value;overlap.oninput=()=>document.querySelector('#chunk-overlap-value').textContent=overlap.value;document.querySelector('#chunk-reset').onclick=()=>{source.value=initial;size.value=100;overlap.value=24;split()};split()}
 const decision=document.querySelector('#decision-kind');
 if(decision){const controls=['decision-kind','decision-size','decision-freshness','decision-cite','decision-query'].map(id=>document.getElementById(id));const update=()=>{const [kind,size,fresh,cite,query]=controls.map(x=>x.value);let title,copy,flow;if(kind==='code'||query==='symbol'){title='精确搜索（grep）';copy='符号或名称查询优先使用当前文件的精确搜索。若问题是概念性的，再补充语义检索。';flow='问题 → grep / 符号索引 → 当前代码';if(kind==='code'&&query==='semantic'){title='精确搜索 + 语义检索';copy='先用精确搜索处理符号，再按概念补充语义查询，并让 Agent 根据结果继续读取相关文件。';flow='问题 → grep 与语义检索 → Agent 继续探索'}}else if(size==='small'){title='直接提供上下文';copy='资料量较小时，可以直接把相关材料交给模型，流程简单；若需要精确来源，再补充引用标记。';flow='小型资料 → 上下文 → 模型回答'}else if(fresh==='live'){title='实时搜索或混合方案';copy='资料频繁变化时，静态向量索引容易过期。优先使用实时数据源或同步索引，并检查新鲜度。';flow='问题 → 实时检索 / 更新索引 → 模型回答'}else if(query==='multi'){title='RAG + 长上下文';copy='先用 RAG 筛选候选资料，再把少量完整文档交给模型综合，可减少全库输入。';flow='问题 → RAG 粗筛 → 长上下文精读'}else{title='RAG 检索';copy=`大量、相对稳定的自然语言资料适合语义检索${cite==='yes'?'并保留来源引用':''}。`;flow='问题 → 语义检索 → 相关片段 → 模型回答'}document.querySelector('#decision-title').textContent=title;document.querySelector('#decision-copy').textContent=copy;document.querySelector('#decision-flow').textContent=flow};controls.forEach(c=>c.onchange=update);update()}
 const taskSelect=document.querySelector('#agent-task');
 if(taskSelect){const taskData={repair:{goal:'修复内存示例里的加法函数并运行检查。',files:{'sample.py':'def add(a, b):\n    return a - b\n\nprint(add(3, 5))'},events:[['assistant','我先读取示例文件，确认当前实现。'],['tool','read_file("sample.py")'],['result','文件已读取。'],['assistant','函数把两个数相减了，我会改成相加。'],['tool','write_file("sample.py", fixed content)'],['result','内存文件已更新。'],['assistant','现在运行内置检查，验证输出。'],['tool','run_check("sample.py")'],['result','输出：8'],['assistant','修复完成。检查结果符合预期。']]},create:{goal:'创建斐波那契示例并验证第 10 项。',files:{},events:[['assistant','我先创建一个计算斐波那契数列的小脚本。'],['tool','write_file("fib.py", program content)'],['result','内存文件已创建。'],['assistant','接着运行固定的 n=10 检查。'],['tool','run_check("fib.py", n=10)'],['result','输出：55'],['assistant','脚本已创建，n=10 的检查结果为 55。']]}};let cursor=0,active;const timeline=document.querySelector('#agent-timeline'),filesBox=document.querySelector('#agent-files'),context=document.querySelector('#agent-context');const reset=()=>{active=taskData[taskSelect.value];cursor=0;timeline.replaceChildren();filesBox.replaceChildren();Object.entries(active.files).forEach(([name,text])=>{const row=document.createElement('div');row.className='agent-file';const b=document.createElement('b');b.textContent=name;const pre=document.createElement('pre');pre.textContent=text;row.append(b,pre);filesBox.append(row)});if(!active.files||!Object.keys(active.files).length)filesBox.innerHTML='<div class="lab-empty">任务尚未创建文件</div>';document.querySelector('#agent-status').textContent='等待运行';document.querySelector('#agent-rounds').textContent='0 轮';context.textContent=`system: 仅使用页面内的模拟工具。\nuser: ${active.goal}`;timeline.innerHTML='<div class="lab-empty">运行后查看模型决策、工具调用和返回结果。</div>'};const step=()=>{if(!active)reset();if(cursor===0)timeline.replaceChildren();if(cursor>=active.events.length){document.querySelector('#agent-status').textContent='任务已完成';return}const [type,text]=active.events[cursor++];const card=document.createElement('article');card.className='agent-event '+type;const kind=document.createElement('div');kind.className='event-type';kind.textContent=type==='assistant'?'模型决策':type==='tool'?'工具调用':'工具结果';const p=document.createElement('p');p.textContent=text;card.append(kind,p);timeline.append(card);timeline.scrollTop=timeline.scrollHeight;document.querySelector('#agent-rounds').textContent=`${Math.ceil(cursor/2)} 事件`;document.querySelector('#agent-status').textContent=cursor>=active.events.length?'任务已完成':'循环继续';if(text.startsWith('内存文件已更新')){filesBox.replaceChildren();const row=document.createElement('div');row.className='agent-file';const b=document.createElement('b');b.textContent='sample.py';const pre=document.createElement('pre');pre.textContent='def add(a, b):\n    return a + b\n\nprint(add(3, 5))';row.append(b,pre);filesBox.append(row)}if(text.includes('已创建')){filesBox.innerHTML='<div class="agent-file"><b>fib.py</b><pre>def fib(n): ...</pre></div>'}context.textContent+=`\n${type}: ${text}`};document.querySelector('#agent-step').onclick=step;document.querySelector('#agent-run').onclick=()=>{while(cursor<active.events.length)step()};document.querySelector('#agent-reset').onclick=reset;taskSelect.onchange=reset;reset()}
})();
</script>'''

PAGES = [
    {
        "source": "RAG 原理和使用场景.md",
        "output": "RAG 原理和使用场景.html",
        "title": "RAG 原理和使用场景",
        "url": "https://labuladong.online/zh/ai-coding/basics/rag-principles/",
        "labs": {"CHUNK_LAB": CHUNK_LAB, "RETRIEVAL_DECISION_LAB": DECISION_LAB},
    },
    {
        "source": "动手实现一个 Coding Agent.md",
        "output": "动手实现一个 Coding Agent.html",
        "title": "动手实现一个 Coding Agent",
        "url": "https://labuladong.online/zh/ai-coding/basics/coding-agent/",
        "labs": {"AGENT_LAB": AGENT_LAB},
    },
]

NAV = [
    ("动手实现一个 AI 聊天机器人.html", "动手实现一个 AI 聊天机器人"),
    ("动手实现一个 RAG 问答机器人.html", "动手实现一个 RAG 问答机器人"),
    ("RAG 原理和使用场景.html", "RAG 原理和使用场景"),
    ("动手实现一个 Coding Agent.html", "动手实现一个 Coding Agent"),
]

for page in PAGES:
    body = markdown.markdown(
        (CONTENT / page["source"]).read_text(encoding="utf-8"),
        extensions=["fenced_code", "tables", "sane_lists"],
    )
    for key, value in page["labs"].items():
        body = body.replace(f"<p>@@{key}@@</p>", value)

    def anchor(match):
        level, title = match.group(1), match.group(2)
        slug = re.sub(r"[^\w\u4e00-\u9fff-]+", "-", title).strip("-").lower()
        return f'<h{level} id="{slug}">{title}</h{level}>'

    body = re.sub(r"<h([1-6])>(.*?)</h\1>", anchor, body)
    nav = "".join(
        f'<a class="{"current" if filename == page["output"] else ""}" href="{filename}">{label}</a>'
        for filename, label in NAV
    )
    html = f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{page["title"]} · 本地学习版</title><style>{BASE_CSS}{STYLE}</style></head><body>
<header class="topbar"><div class="brand"><span class="brand-mark">yd</span>labuladong 的算法笔记</div><nav class="main-nav"><span>路线图</span><span>入门</span><span>算法</span><span class="selected">AI 开发</span><span>全栈</span><span>题库</span><span>更多⌄</span></nav><span class="local-badge">本地学习版</span></header>
<div class="layout"><aside class="leftbar"><h3>Agent 开发基础</h3>{nav}<div class="group">当前页面的章节</div><div id="left-sections"></div></aside><main class="article" id="article-top">{body}<div class="footer-note">本地学习整理 · 交互演示为离线模拟。<br>文章来源：<a href="{page["url"]}" target="_blank" rel="noreferrer">labuladong.online</a></div></main><aside class="rightbar"><strong>此页内容</strong><nav id="toc"></nav></aside></div>
{SCRIPT}</body></html>'''
    (CONTENT / page["output"]).write_text(html, encoding="utf-8")
    print(f'Created {page["output"]}')
