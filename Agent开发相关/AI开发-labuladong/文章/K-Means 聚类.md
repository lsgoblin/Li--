> 原文：[https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans/](https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans/)

# K-Means 聚类算法

> 一句话总结 K-Means 不需要标签，反复执行「把样本分给最近的质心」和「把质心移到簇内均值」两步，把数据自动分成 k k k 组。

当手里有一批数据，却没有人工标注的类别时，**K-Means 聚类算法**可以先按特征的相似程度把数据分组。

它主要用在「先找出数据中有哪些群体」的场景，比如按消费行为划分客户群体、把图片中的相近颜色压缩成少量代表色等等。

前文介绍的 [逻辑回归](https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression/) 和 [K 近邻算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/)，都依靠已经打好标签的数据来预测新样本，属于**监督学习**。

K-Means 不需要标签，解决的不是「新样本属于哪个已知类别」，而是「哪些样本更相似，可以放在同一组」，属于 [机器学习的基本概念](https://labuladong.online/zh/ai-coding/machine-learning/ml-basics/) 中介绍的**无监督学习**。

它的思路很直观：先指定要分成 kkk 组，再反复分配样本和移动各组的中心，让每组样本尽量靠近自己的中心。本文就用一批二维数据，直观展示这个过程。

## 用一个中心代表一组数据

为了方便讲解，我们仍沿用机器设备的例子，每台机器有温度、振动这两个特征，构造 24 条模拟记录。我们的目标是找出哪些记录相近、应该怎样分组。

下面列出前六条，完整数据放在后面的编辑器中：

<table><thead><tr><th style="text-align: center;">温度</th><th style="text-align: center;">振动</th></tr></thead><tbody><tr><td style="text-align: center;">48 °C</td><td style="text-align: center;">1.2 mm/s</td></tr><tr><td style="text-align: center;">54 °C</td><td style="text-align: center;">2.6 mm/s</td></tr><tr><td style="text-align: center;">61 °C</td><td style="text-align: center;">1.5 mm/s</td></tr><tr><td style="text-align: center;">51 °C</td><td style="text-align: center;">3.4 mm/s</td></tr><tr><td style="text-align: center;">64 °C</td><td style="text-align: center;">2.9 mm/s</td></tr><tr><td style="text-align: center;">57 °C</td><td style="text-align: center;">2.1 mm/s</td></tr></tbody></table>

把振动作为纵坐标，温度作为横坐标，每条记录可以看成平面上的一个点。

本文沿用 [特征缩放](https://labuladong.online/zh/ai-coding/machine-learning/ml-basics/) 的思路，温度除以 10，振动保持不变，让这两个特征的绝对数值靠近，方便处理。后面的距离与质心更新都使用缩放后的坐标。

K-Means 把每一组叫作一个**簇（cluster）**，用一个**质心（centroid）** 表示它的中心位置。

下面先展示这批点分成三个簇后的结果，同色圆点属于同一个簇，叉号表示质心：

24 条模拟记录分为三个簇，同色圆点属于同一个簇，叉号表示质心。横轴是温度除以 10，纵轴是振动。

质心怎么计算呢？对簇内的样本逐个特征求平均就行。

例如，簇 0 包含前六条记录，我们只需要把这 6 个点的横坐标、纵坐标分别求和求平均，就得到了质心的坐标：

这里用希腊字母 μ\muμ 表示质心，它概括了这一组样本的平均位置，可能落在几个数据点之间。

**K-Means 算法有一个超参数 kkk，表示要把数据集分成几个簇**。本文先取 k=3k=3k=3，也就是找到三个中心，把所有数据分为三类。

## 反复分配样本，更新质心

现在出现了一个问题：知道具体的分组才能求平均得到质心，知道质心才能按距离分组，那该从哪里开始？

K-Means 的做法是先随意选出 kkk 个初始质心，再交替做两个动作：**按最近距离分组，用组内均值更新质心**。

<svg aria-roledescription="flowchart-v2" class="flowchart" id="mermaid-1-1791623740915" role="graphics-document document" style="max-width: 352.5px;" viewbox="0 0 352.5 670" width="100%" xmlns="http://www.w3.org/2000/svg"><g><marker class="marker flowchart-v2" id="mermaid-1-1791623740915_flowchart-v2-pointEnd" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 0 L 10 5 L 0 10 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791623740915_flowchart-v2-pointStart" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="4.5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 5 L 10 10 L 10 0 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791623740915_flowchart-v2-circleEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="11" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker flowchart-v2" id="mermaid-1-1791623740915_flowchart-v2-circleStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791623740915_flowchart-v2-crossEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="12" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791623740915_flowchart-v2-crossStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M218.5,62L218.5,66.167C218.5,70.333,218.5,78.667,218.5,86.333C218.5,94,218.5,101,218.5,104.5L218.5,108" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjE4LjUsInkiOjYyfSx7IngiOjIxOC41LCJ5Ijo4N30seyJ4IjoyMTguNSwieSI6MTEyfV0=" id="L_A_B_0" marker-end="url(#mermaid-1-1791623740915_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M174.625,166L167.854,170.167C161.083,174.333,147.542,182.667,140.771,190.333C134,198,134,205,134,208.5L134,212" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MTc0LjYyNSwieSI6MTY2fSx7IngiOjEzNCwieSI6MTkxfSx7IngiOjEzNCwieSI6MjE2fV0=" id="L_B_C_0" marker-end="url(#mermaid-1-1791623740915_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M134,270L134,274.167C134,278.333,134,286.667,140.764,301.399C147.527,316.131,161.054,337.262,167.818,347.828L174.581,358.393" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTM0LCJ5IjoyNzB9LHsieCI6MTM0LCJ5IjoyOTV9LHsieCI6MTc2LjczNzg3NTI4ODY4MzYsInkiOjM2MS43NjIxMjQ3MTEzMTY0fV0=" id="L_C_D_0" marker-end="url(#mermaid-1-1791623740915_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M260.262,361.762L267.385,350.635C274.508,339.508,288.754,317.254,295.877,297.46C303,277.667,303,260.333,303,243C303,225.667,303,208.333,296.797,195.849C290.594,183.365,278.188,175.731,271.985,171.914L265.782,168.096" data-edge="true" data-et="edge" data-id="L_D_B_0" data-points="W3sieCI6MjYwLjI2MjEyNDcxMTMxNjQsInkiOjM2MS43NjIxMjQ3MTEzMTY0fSx7IngiOjMwMywieSI6Mjk1fSx7IngiOjMwMywieSI6MjQzfSx7IngiOjMwMywieSI6MTkxfSx7IngiOjI2Mi4zNzUsInkiOjE2Nn1d" id="L_D_B_0" marker-end="url(#mermaid-1-1791623740915_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M218.5,534L218.5,540.167C218.5,546.333,218.5,558.667,218.5,570.333C218.5,582,218.5,593,218.5,598.5L218.5,604" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6MjE4LjUsInkiOjUzNH0seyJ4IjoyMTguNSwieSI6NTcxfSx7IngiOjIxOC41LCJ5Ijo2MDh9XQ==" id="L_D_E_0" marker-end="url(#mermaid-1-1791623740915_flowchart-v2-pointEnd)" style=";"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(303, 243)"><g class="label" data-id="L_D_B_0" transform="translate(-8, -12)"><foreignobject height="24" width="16"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>是</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(218.5, 571)"><g class="label" data-id="L_D_E_0" transform="translate(-8, -12)"><foreignobject height="24" width="16"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>否</p></span></div></foreignobject></g></g></g><g class="nodes"><g class="node default" id="flowchart-A-0" transform="translate(218.5, 35)"><rect class="basic label-container" height="54" style="" width="222.1875" x="-111.09375" y="-27"></rect><g class="label" style="" transform="translate(-81.09375, -12)"><rect></rect><foreignobject height="24" width="162.1875"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>任意选择 k 个初始质心</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-B-1" transform="translate(218.5, 139)"><rect class="basic label-container" height="54" style="" width="252" x="-126" y="-27"></rect><g class="label" style="" transform="translate(-96, -12)"><rect></rect><foreignobject height="24" width="192"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>把每个样本分给最近的质心</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-C-3" transform="translate(134, 243)"><rect class="basic label-container" height="54" style="" width="252" x="-126" y="-27"></rect><g class="label" style="" transform="translate(-96, -12)"><rect></rect><foreignobject height="24" width="192"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>对每个簇求平均，更新质心</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-D-5" transform="translate(218.5, 427)"><polygon class="label-container" points="107,0 214,-107 107,-214 0,-107" transform="translate(-106.5, 107)"></polygon><g class="label" style="" transform="translate(-80, -12)"><rect></rect><foreignobject height="24" width="160"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>质心是否还在明显移动</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-E-9" transform="translate(218.5, 635)"><rect class="basic label-container" height="54" style="" width="172" x="-86" y="-27"></rect><g class="label" style="" transform="translate(-56, -12)"><rect></rect><foreignobject height="24" width="112"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>得到分组和质心</p></span></div></foreignobject></g></g></g></g></g></svg>

下面我们就用代码展示这个过程。

### 把样本分给最近的质心

k=3k=3k=3，我们随便选择 3 个初始质心，就选择索引为 `1、3、5` 的三条记录好了。

这三条记录缩放后的坐标是 (5.4,2.6)(5.4,2.6)(5.4,2.6)、(5.1,3.4)(5.1,3.4)(5.1,3.4) 和 (5.7,2.1)(5.7,2.1)(5.7,2.1)。

每个点分别计算到三个中心的距离，选择最近的那个。被选作初始质心的三个样本，到它们各自质心的距离都是 0。

下面的代码会根据距离把所有样本点分配给三个初始质心：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
初始质心: tensor([[5.4000, 2.6000],
        [5.1000, 3.4000],
        [5.7000, 2.1000]])
```

```
各簇点数： [3, 11, 10]
```

![Notebook output](../原文/资源/9f571167990c8db60edd.png)

左图中的点还没有分组；右图中，圆点颜色表示分组结果，淡色线段连接它选择的质心。

三个质心的位置没有变，变化的是每个点的归属，输出的 `3、11、10` 就是第一次分组后各簇的点数。

### 对每个簇求平均

现在已经有了 k=3k=3k=3 个初始质心，并且认领了所有数据点。

但是很显然，初始质心整体偏左，并没有位于数据点的中心。所以接下来，我们要用每组数据的平均坐标更新质心的坐标。

下面的代码会打印三个簇的点数、旧质心和新质心，并用箭头画出质心的移动：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
簇 0：3 个点，(5.400, 2.600) -> (6.433, 3.033)
簇 1：11 个点，(5.100, 3.400) -> (6.291, 4.982)
簇 2：10 个点，(5.700, 2.100) -> (7.130, 1.990)
```

![Notebook output](../原文/资源/673d868567c822d35925.png)

空心圆是旧质心位置，叉号是新质心位置。

`inputs[assignments == cluster]` 取出当前簇的全部样本，`mean(dim=0)` 分别计算横坐标和纵坐标的平均值。

第一次分组后，新质心约为 (6.433,3.033)(6.433,3.033)(6.433,3.033)、(6.291,4.982)(6.291,4.982)(6.291,4.982) 和 (7.130,1.990)(7.130,1.990)(7.130,1.990)，三个簇分别有 3、11、10 个点。

**质心一变，某些样本距离哪个质心更近，也可能跟着改变**。所以还要让每个质心根据新的位置，重新认领数据点。

重新分类数据点之后，再更新质心的位置，再重新分类数据点，再更新质心的位置...

不断重复这两步，直到质心的位置不再明显变化，则说明质心移动到了一个合理的位置。

## 为什么质心要取平均值

前面不断分组和移动质心，背后其实是在最小化一个损失函数：同一个簇里的点，应该尽量靠近自己的质心。

为了把距离写得更紧凑，数学上会用双竖线表示**范数**。范数可以理解为向量的长度，这里使用的 L2 范数，就是两个点之间的欧氏距离。

对于二维点 x=(x1,x2)x=(x_1,x_2)x=(x1​,x2​) 和质心 μ=(μ1,μ2)\mu=(\mu_1,\mu_2)μ=(μ1​,μ2​)：

设第 iii 个样本是 xix_ixi​，它所属簇的质心是 μci\mu_{c_i}μci​​。K-Means 把每个样本到质心的欧氏距离平方，再全部加起来：

**这个 JJJ 叫作簇内平方和，它就是 K-Means 的损失函数**，也可以称为目标函数。JJJ 越小，说明每个簇内的样本越集中，K-Means 的目标就是尽量减小 JJJ。

### 平均值让损失最小

先看一个简单的一维例子。假设某个簇已经固定包含三个点 `1、2、6`，我们要选一个中心位置 mmm，让平方距离之和最小：

这是一个开口向上的二次函数。横轴是中心 mmm，纵轴是这三个固定样本到中心的平方距离之和：

固定簇内样本为 1、2、6，横轴为中心 m，纵轴为平方距离之和 J(m)。抛物线在均值 m=3 处取得最小值 14。

取 m=2m=2m=2 时，平方距离之和为 `17`；取 m=3m=3m=3 时降到 `14`；取 m=4m=4m=4 时又变回 `17`。最低点恰好是三个样本的平均值 (1+2+6)/3=3(1+2+6)/3=3(1+2+6)/3=3，而不是最小值和最大值的中点 (1+6)/2=3.5(1+6)/2=3.5(1+6)/2=3.5。

沿用 [梯度下降](https://labuladong.online/zh/ai-coding/machine-learning/ml-gradient-descent/) 中的求导方法，J′(m)=6m−18J'(m)=6m-18J′(m)=6m−18，令导数为 0，也能得到 m=3m=3m=3。

这个结论与数据有几维无关。假设一个簇中有 nnn 个样本，质心就是这些样本的平均值：

无论样本是一维、二维还是更高维，固定分组后，把质心更新为簇内样本的平均值，都能让当前分组的 JJJ 最小。

这个结论的关键前提是，K-Means 最小化的是**欧氏距离的平方和**。如果换一种距离和损失函数，最合适的中心就不一定是平均值。

### 一步步降低损失

现在应该就能理解 K-Means 为什么要交替做两个动作：

- **质心固定时**，把每个点分给最近的质心，让 JJJ 在当前质心下达到最小。
- **分组固定时**，把质心更新为簇内样本的平均值，让当前分组的 JJJ 达到最小。

这两步都会试图最小化 JJJ，交替执行它们，JJJ 通常会逐步下降，当 JJJ 几乎不再下降时，分组和质心就稳定了。

## 运行完整的聚类过程

下面的编辑器包含全部 24 条记录，以及初始化、分配、更新和绘图的完整流程。

`initial_indices = [1, 3, 5]` 表示用第 2、4、6 条记录作为初始质心，因为列表索引从 0 开始。质心数量由列表长度决定，因此这里是 k=3k=3k=3。

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
第 0 轮：J=112.170
第 1 轮：J=41.940
第 2 轮：J=34.864
第 3 轮：J=31.898
第 4 轮：J=31.086
第 5 轮：J=31.086
簇 0：6 个点，质心=(5.583, 2.283)
簇 1：9 个点，质心=(6.222, 5.244)
簇 2：9 个点，质心=(7.811, 2.544)
```

![Notebook output](../原文/资源/e5fa68fb60142e03719a.png)

![Notebook output](../原文/资源/20abe09d1e88044e0710.png)

![Notebook output](../原文/资源/bc7e7017b079fa2b1ebe.png)

![Notebook output](../原文/资源/bc10b6d6ac6095e581a3.png)

前三张图分别展示初始状态、第 1 轮和最后一轮。圆点的颜色表示当前分组，`X` 表示质心，虚线连接质心在历轮中的位置。

最开始，三个中心都在图的左侧；第一轮更新时，三个中心都明显移动；继续迭代后，它们分别稳定在左下方、上方和右侧区域。

样本也随着距离关系的变化重新分组，最终形成三个簇。

<table><thead><tr><th style="text-align: center;">分组</th><th style="text-align: center;">点的数量</th><th style="text-align: center;">质心坐标</th></tr></thead><tbody><tr><td style="text-align: center;">簇 0</td><td style="text-align: center;">6</td><td style="text-align: center;"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">(</mo><mn>5.583</mn><mo separator="true">,</mo><mn>2.283</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(5.583,2.283)</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 1em; vertical-align: -0.25em;"></span><span class="mopen">(</span><span class="mord">5.583</span><span class="mpunct">,</span><span class="mspace" style="margin-right: 0.1667em;"></span><span class="mord">2.283</span><span class="mclose">)</span></span></span></span></td></tr><tr><td style="text-align: center;">簇 1</td><td style="text-align: center;">9</td><td style="text-align: center;"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">(</mo><mn>6.222</mn><mo separator="true">,</mo><mn>5.244</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(6.222,5.244)</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 1em; vertical-align: -0.25em;"></span><span class="mopen">(</span><span class="mord">6.222</span><span class="mpunct">,</span><span class="mspace" style="margin-right: 0.1667em;"></span><span class="mord">5.244</span><span class="mclose">)</span></span></span></span></td></tr><tr><td style="text-align: center;">簇 2</td><td style="text-align: center;">9</td><td style="text-align: center;"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">(</mo><mn>7.811</mn><mo separator="true">,</mo><mn>2.544</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(7.811,2.544)</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 1em; vertical-align: -0.25em;"></span><span class="mopen">(</span><span class="mord">7.811</span><span class="mpunct">,</span><span class="mspace" style="margin-right: 0.1667em;"></span><span class="mord">2.544</span><span class="mclose">)</span></span></span></span></td></tr></tbody></table>

三个簇分别概括了左下方、上方和右侧的点，我们关心的是哪些点被放在一起，以及它们的平均位置。

你可以把 `initial_indices` 减为两个索引，试试 k=2k=2k=2 时的结果，算法的分组粒度会更粗。

更多的质心可以更细致地概括数据，但也不是越多越好，极端情况下每个点可以单独作为一个簇，此时 JJJ 下降到 0。但我们本意是从数据中划分出有代表性的几个簇，这样的分组失去了意义。

因此，选择 kkk 时要结合分组用途，权衡组内的集中程度和分组数量。

## 初始化会影响最终结果

保持同样的 24 个样本和 k=3k=3k=3，只改变初始中心，最后都会得到上面的三组点吗？

下面分别从 `[1, 3, 5]` 和 `[20, 2, 21]` 这两组样本出发。两次使用完全相同的分配、均值更新和停止条件，分别打印最终损失、各簇的样本索引，并画出分组：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
initial_indices = [1, 3, 5]
final J = 31.086, rounds = 5
cluster 0: [0, 1, 2, 3, 4, 5]
cluster 1: [15, 16, 17, 18, 19, 20, 21, 22, 23]
cluster 2: [6, 7, 8, 9, 10, 11, 12, 13, 14]
```

![Notebook output](../原文/资源/5125b54c5338bc5f9339.png)

```
initial_indices = [20, 2, 21]
final J = 36.943, rounds = 3
cluster 0: [12, 16, 17, 18, 20, 22, 23]
cluster 1: [0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14]
cluster 2: [1, 3, 15, 19, 21]
```

![Notebook output](../原文/资源/b2baae944606feeb568b.png)

第一组得到的最终 JJJ 为 `31.086`，三个簇分别有 `6、9、9` 个样本；第二组的最终 JJJ 为 `36.943`，三个簇分别有 `7、12、5` 个样本。结合输出的样本索引和图像，可以看到样本的归属也变了。

**两次运行都已经稳定下来，最终结果却有好坏之分**。第二组的质心和分组已经不再变化，但第一组能得到更小的损失，所以第二组得到的并非全局最优解。

前面每一步求出的最小值，都以当前质心或当前分组为前提；换一套分组和质心，整体损失仍可能更低。

这就是 [局部最优与全局最优](https://labuladong.online/zh/ai-coding/machine-learning/ml-local-global-optima/) 在 K-Means 中的具体表现：每一步都降低损失，也可能停在一个次优的结果上。

### 用 K-Means++ 选择初始中心

能不能改善初始中心的选择，让算法更有机会找到好的分组？

直觉上，如果几个初始中心挤在同一个小区域，其他区域一开始就没有中心代表它们。让初始中心分散一些，有机会减少后续调整，并找到损失更低的分组。

[K-Means++](https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf) 提供了一种选择规则：**离已有中心越远的样本，越有机会成为下一个中心**。

具体分为四步：

1. 从所有样本中等概率随机选择一个，作为第一个中心。
2. 对每个样本，找到离它最近的已选中心，计算两者的平方距离。
3. 按这些平方距离分配概率，随机抽取下一个中心。
4. 加入新中心后，重新计算距离和概率，直到选满 kkk 个中心。

比如，三个候选样本到最近中心的距离分别是 1、2、3，那么平方距离就是 1、4、9，抽样概率分别为 1/141/141/14、4/144/144/14、9/149/149/14，距离最远的样本更容易被选中。

这样一来，如果一个样本附近已经有中心，就不急着在这个中心旁边再选一个中心。离所有已选中心都远的样本，才更有可能成为下一个中心。

**K-Means++ 改变的是初始化方式**，选出 kkk 个中心后，继续执行原来的「按最近中心分组、按组求均值」循环。

下面仍使用相同的 24 个样本和 k=3k=3k=3。代码中的 `nearest_squared` 保存每个样本到最近中心的平方距离，除以总和就得到 `probabilities`；`torch.multinomial(probabilities, 1)` 按这些概率抽取一个样本索引。

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
center 1: index=20
```

![Notebook output](../原文/资源/c2f8549ec34597ad648f.png)

```
center 2: index=2, probability=0.0852
```

![Notebook output](../原文/资源/abdcdc9976bfd9c58539.png)

```
center 3: index=21, probability=0.0915
```

![Notebook output](../原文/资源/e65ab98e56d89ff4bb43.png)

```
initial_indices = [20, 2, 21]
```

```
initial J = 55.240
final J = 36.943, rounds = 3
```

![Notebook output](../原文/资源/2ee7190722b6d133dbbb.png)

前三张图依次展示选出 1、2、3 个中心的过程，橙色 `X` 旁的数字表示选择顺序。最后一张图展示用这些中心运行 K-Means 后的分组。

固定 `seed=0` 时，依次选中索引 `[20, 2, 21]`，恰好是上面得到次优结果的那组起点，最终 JJJ 仍为 `36.943`。

**K-Means++ 改善了选择初始中心的方式，仍然没有消除局部最优的问题**。它按概率抽样，换一个随机种子，选出的中心和最终结果也可能不同。

### 结合多次重启

我们可以把 K-Means++ 和 [局部最优与全局最优](https://labuladong.online/zh/ai-coding/machine-learning/ml-local-global-optima/) 介绍的随机重启结合起来：每次用不同的随机种子选择初始中心，完整运行 K-Means，最后保留损失最小的结果。

下面固定 k=3k=3k=3，使用 `seed=0、1、2、3、4、5` 运行 6 次。`results` 保存每次的最终损失、种子和质心，`min` 根据最终损失选出最好的一次：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
seed    initial indices    final J
   0        [20, 2, 21]     36.943
   1       [13, 22, 21]     38.604
   2        [0, 12, 21]     30.668
   3       [10, 22, 21]     32.072
   4        [10, 19, 2]     30.668
   5        [11, 0, 23]     30.781
```

```
best_seed = 2, best J = 30.668
```

![Notebook output](../原文/资源/105bf03919b6a7eeadd4.png)

这次运行中，`seed=0` 的最终 JJJ 为 `36.943`，`seed=1` 为 `38.604`，而 `seed=2` 得到了更低的 `30.668`。最后一张图展示这些运行中损失最小的分组。

多次重启增加了找到更好分组的机会，但有限次尝试不能保证找到全局最优解。实际使用时，可以在可接受的计算时间内多试几次，保留最终损失最小的结果。

## 练习：K-Means++ 初始化

K-Means 的迭代过程会在下一篇的颜色量化题中练习，下面这道题只考 K-Means++ 选择初始中心的过程。为了让结果可以复现，题目提前给出了每次抽样用到的随机数，你需要按最近中心的平方距离计算概率，再用这些随机数确定选中哪个样本：

电商平台的运营团队想用 K-Means 按消费行为把用户分成 `k` 个群体。如果随机挑出的几个初始中心恰好挤在同一群用户里，其他群体一开始就没有中心代表它们，算法很可能停在一个很差的分组上。K-Means++ 逐个挑选初始中心，离已选中心越远的用户越容易被选中，让初始中心尽量分散在各个群体中。

K-Means 和 K-Means++ 的原理，可以参考 [K-Means 聚类算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans/)。

给你一个形状为 `(n, d)` 的 `float32` 张量 `x`，每一行是一位用户经过标准化的 `d` 个消费特征；再给你簇的数量 `k`，以及形状为 `(k,)` 的 `float32` 张量 `uniforms`，其中每个值都是 `[0, 1)` 内的随机数。请实现函数 `kmeans_plus_plus_init`，按 K-Means++ 规则依次选出 `k` 个样本作为初始中心，返回形状为 `(k,)` 的 `int64` 张量，按选择顺序列出这些样本在 `x` 中的下标。

选择过程如下：

1. 第一个中心从所有样本中等概率选取，下标为 ⌊u0⋅n⌋\lfloor u_0 \cdot n \rfloor⌊u0​⋅n⌋，其中 u0u_0u0​ 是 `uniforms[0]`。
2. 选第 jjj 个中心（j≥1j \ge 1j≥1）时，对每个样本 iii，计算它到**最近的已选中心**的平方欧氏距离 DiD_iDi​。
3. 样本 iii 被选中的概率为 pi=Di/∑t=0n−1Dtp_i=D_i/\sum_{t=0}^{n-1}D_tpi​=Di​/∑t=0n−1​Dt​。按下标顺序累加概率，选择满足 p0+p1+⋯+pi>ujp_0+p_1+\cdots+p_i>u_jp0​+p1​+⋯+pi​>uj​ 的最小下标 iii，其中 uju_juj​ 是 `uniforms[j]`。
4. 把新中心加入已选中心，重复第 2、3 步，直到选满 `k` 个中心。

设 CCC 是已选中心的下标集合，第 2 步的距离定义为：

第 3 步可以这样理解：把 `[0, 1)` 按下标顺序切成 `n` 段，第 iii 段的长度是 pip_ipi​，uju_juj​ 落在哪一段，就选哪个样本。注意比较使用严格大于，所以 uj=0u_j=0uj​=0 时选中的是第一个概率大于 0 的样本。

K-Means 教程中的示例代码用 `torch.multinomial` 按这些概率抽样，结果取决于随机数生成器的内部状态。为了让结果可以复现，本题把每次抽样用到的随机数预先生成好，通过 `uniforms` 传入，并规定用上面的累积概率规则确定抽中哪个样本。

已选中心到自身的距离为 0，与某个已选中心特征完全相同的样本距离也为 0，它们的概率都是 0，不会被选中。

本题只负责选出初始中心，不需要继续执行 K-Means 的分组和均值更新。所有计算均在 CPU 上完成。

**数据范围：**

- `x.dim() == 2`，`x.shape == (n, d)`，`1 <= n <= 64`，`1 <= d <= 8`
- `-10 <= x[i][j] <= 10`，所有值均为有限数
- `k` 是整数，且 `1 <= k <= n`
- `uniforms.shape == (k,)`，`0 <= uniforms[j] < 1`
- `x` 中至少有 `k` 个互不相同的样本（行），因此每一步 ∑tDt>0\sum_t D_t>0∑t​Dt​>0
- 测试数据保证浮点舍入误差不会改变选择结果：非零的随机数与各段的端点之间都留有足够间隔

**示例 1**

```
输入：x = [[0.0, 0.0], [1.0, 0.0], [0.0, 2.0], [3.0, 0.0]], k = 3, uniforms = [0.1, 0.5, 0.3]
输出：[0, 3, 2]
```

第一个中心的下标为 ⌊0.1×4⌋=0\lfloor 0.1 \times 4 \rfloor = 0⌊0.1×4⌋=0。四位用户到用户 0 的平方距离为 `[0, 1, 4, 9]`，总和为 14，累积概率为 `[0, 1/14, 5/14, 1]`，第一个大于 0.5 的位置是下标 3，离用户 0 最远的用户 3 成为第二个中心。

此时用户 1、用户 2 仍然离用户 0 更近，最近平方距离变为 `[0, 1, 4, 0]`，累积概率为 `[0, 0.2, 1, 1]`，第一个大于 0.3 的位置是下标 2。三个初始中心分别位于原点、横轴远端和纵轴方向。

**示例 2**

```
输入：x = [[1.0, 1.0], [1.0, 1.0], [4.0, 5.0]], k = 2, uniforms = [0.2, 0.0]
输出：[0, 2]
```

第一个中心的下标为 ⌊0.2×3⌋=0\lfloor 0.2 \times 3 \rfloor = 0⌊0.2×3⌋=0。用户 1 与用户 0 的特征完全相同，平方距离为 0；用户 2 的平方距离为 25，累积概率为 `[0, 0, 1]`。虽然 `uniforms[1]` 取到了 0，但第一个严格大于 0 的位置是下标 2，所以不会把和用户 0 一模一样的用户 1 选作另一个中心。

## 总结

K-Means 的质心和分组互相影响：当前质心决定样本归属，当前分组又决定质心应该移到哪里。反复做这两件事，得到一组相互匹配的中心和分组。

与 KNN 相比，KNN 的 kkk 是参与投票的邻居数量，依靠已有标签预测；K-Means 的 kkk 是簇的数量，通过移动质心发现数据中的分组。

如果把二维点换成图片中的 RGB 像素，质心就变成了代表色。接下来的 [K-Means 实战：颜色量化](https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans-color-quantization/) 会展示一个更有趣的例子，用同一套算法，把一张照片里的大量颜色概括成一个小调色板。
