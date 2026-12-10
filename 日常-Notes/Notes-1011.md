## 个人项目的一些思考

### 个人学习助手

1.先补充版本号的命名格式先



### 有关自己项目的后续优化过程思路



1.优化AGENT文件

2.先规定全部先看AGENT文件

3.重新命名分支并新建一个分支，并进行后期作品的打磨

4.同步并核对一遍md文件

5.agent文件需要先规定对应的约束DSH，1.不要乱设置脚本，设置的中间产物与最终结果无关的脚本都需要进行删除处理

6.DSH只负责执行任务，而不是负责

7.优化当前的项目结构




1.疑问
我需要知道G1-5的项目验收标准在哪里，最终所达到的效果在哪里看
我们采用的数据源是什么，设置源需要进行评分标准，我们的评分标准又是采用什么


2.设置分支
data-evaluation
simulation-scale
product-demo
deployment-alerting


注意：当前所有的子agent都有对应的权限，或者说需要规定好对应的agent所需要的权限，比如Aagent的权限是，则做这项测试时则可以直接上线真实测试而不是离线测试


在对应的目录中设置对应上下文以及交接文档
分支	日志与交接目录
data-evaluation	artifacts/branch-work/data-evaluation/
simulation-scale	artifacts/branch-work/simulation-scale/
product-demo	artifacts/branch-work/product-demo/
deployment-alerting	artifacts/branch-work/deployment-alerting/
并将之前的交接记录的删除，保留上面四个交接目录，并将之前的交接记录给分类到这四个交接目录中




### 验收位置

正式验收标准在[新版命题：量化目标 (line 24)](/D:/test/多智能体仿真舆情监测与投诉预警/docs/sources/2026-09-30-新版命题-多智能体仿真舆情监测.md:24)和[第四节“验收标准” (line 38)](/D:/test/多智能体仿真舆情监测与投诉预警/docs/sources/2026-09-30-新版命题-多智能体仿真舆情监测.md:38)；各项目前是否达标见[测试报告的“命题验收清单” (line 23)](/D:/test/多智能体仿真舆情监测与投诉预警/docs/delivery/test-report.md:23)。

### G3,4,5
| 内部关口 | 检查什么 | 尚缺的关键证据 |
| --- | --- | --- |
| G3 | 动态多智能体仿真与完整规模 | 完整有效的 500×30 运行及消息影响后续行为的充分证据 |
| G4 | 报告、预警、Web 与部署 | 真实推送和时效回执、完整出口隔离等证据 |
| G5 | 综合评测与交付 | 足量真实历史事件的可复算评分；目前正式评分仍不可计算 |





### 有关数据评测方向的内容


指标	人工标注是瓶颈吗	还缺什么
情感三分类	否（标注已齐）	配对的正式标题级预测（需授权模型调用）
走势方向	是（一侧）	真人方向标签 + 新的观察数据采集授权
事件数扩到 10—20	是	27 个人工槽位（外加预测与观察证据）

D:\test\多智能体仿真舆情监测与投诉预警\artifacts\branch-work\data-evaluation\
  evidence\20261011\v03\annotation\
    review-sheet-a-v1.csv    ← 14 行（每单位第 1 槽）
    review-sheet-b-v1.csv    ← 13 行（每单位第 2 槽）
    submission-shell-a-v1.json
    submission-shell-b-v1.json
    