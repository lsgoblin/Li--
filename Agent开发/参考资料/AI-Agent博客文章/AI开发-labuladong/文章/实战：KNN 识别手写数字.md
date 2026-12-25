> 原文：[https://labuladong.online/zh/ai-coding/machine-learning/ml-knn-digits/](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn-digits/)

# 实战：KNN 识别手写数字

> 一句话总结 把图片展开成像素向量后，KNN 照样可以按距离找邻居、让邻居投票，识别手写数字。

[K 近邻算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/) 用温度和振动寻找相似设备，核心只有两步：找出最近的几个样本，让它们的标签投票。

如果换了更复杂的数据，这个方法还能用吗？我们来看一个经典的问题：识别手写数字。

图片其实就是由若干像素构成的，如果我们把一张手写数字图片变成一组数字，就能计算两张图片之间的距离。遇到一张没见过的手写数字，找出训练集中最相似的几张，看看它们对应着哪个数字，就能猜测新的手写数字是几了。

比如下图左边这张图片，训练集中和它最相似的 5 张里，4 张写的是 5，1 张写的是 9，所以算法把它识别成 5：

本文用真实的图片数据实践一下 KNN 算法，编写一套手写数字识别算法，并对比不同的 kkk 对算法的识别准确度有什么影响。

## 把图片变成样本

### 一张图片就是一组像素

我们使用 scikit-learn 自带的 [手写数字数据集 `load_digits`](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html)。它包含 1797 张图片，每张图片对应的标签是 `0～9`，分别对应阿拉伯数字 `0～9`；每张图片只有 8×88\times88×8 个灰度像素，每个像素可以用一个 `0～16` 的整数表示。

下面左边是一张数字图片，对应的标签是 `3`，右边标出了这张图片每个像素的值：

我们用黑色表示 `0`，白色表示 `16`，中间的数值显示为不同深浅的灰色。计算机拿到的手写数字图片，就是这样一个 8×88\times88×8 的数字矩阵。

用 `load_digits()` 就能读取这些图片和标签，数据随库一起提供，无需额外下载。我们用 `images` 保存图片，`y` 保存标签，`images[i]` 和 `y[i]` 就对应第 `i` 张图片及其真实标签。

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
图片 Tensor 的形状： (1797, 8, 8)
```

```
标签： 0
```

![Notebook output](../原文/资源/0554a07f1863f07e28a3.png)

scikit-learn 库在本文只负责加载数据，后面的距离计算、寻找邻居和投票等算法都用 PyTorch 实现。

### 从二维坐标到 64 维向量

如果样本只有温度、振动两个特征，每个样本就能表示成一个二维坐标。

在本文的场景中，一张灰度图是一个 8×88\times88×8 的像素矩阵，每个像素是一个整数，**把二维矩阵展开成一行，就得到一个长度为 64 的向量**。

二维和 64 维的距离计算有什么区别？只是要比较的特征多了。我们仍然用 [K 近邻算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/) 中的欧氏距离：原来把两个特征的平方差相加，现在把 64 个对应像素的平方差相加，再开平方。

下面的编辑器先把所有图片展开并缩放，得到输入 `x`，然后计算图片 36 和另外两张图片的距离：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
样本表的形状： (1797, 64)
原图第一行： [0.0, 0.0, 6.0, 14.0, 10.0, 2.0, 0.0, 0.0]
前 8 个特征： [0.0, 0.0, 0.375, 0.875, 0.625, 0.125, 0.0, 0.0]
```

```
图片 36（标签 0）和图片 55（标签 0）的距离：1.454
图片 36（标签 0）和图片 56（标签 1）的距离：3.461
```

图片 36 和图片 55 写的都是 0，距离约为 `1.454`；图片 56 写的是 1，和图片 36 的距离约为 `3.461`。

可以看到，两张图片在相同位置上的像素越接近，算出的距离就越小。

识别一张新图片时，就是把它和训练集中的每张图片都这样算一遍距离，再从中找出最近的几张。

## 划分训练集、验证集和测试集

预测一张图片时，不能从包含它自己的图片中找邻居，否则距离为 0 的自己就会参与投票。

沿用 [过拟合与泛化](https://labuladong.online/zh/ai-coding/machine-learning/ml-overfitting/) 中的数据分工，我们先打乱样本编号，再按约 `6:2:2` 分成三份：

<table><thead><tr><th style="text-align: center;">数据</th><th style="text-align: center;">图片数量</th><th style="text-align: left;">用途</th></tr></thead><tbody><tr><td style="text-align: center;">训练集</td><td style="text-align: center;">1078</td><td style="text-align: left;">保存图片和标签，作为查找邻居的依据</td></tr><tr><td style="text-align: center;">验证集</td><td style="text-align: center;">359</td><td style="text-align: left;">观察误判、比较不同的 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 0.6944em;"></span><span class="mord mathnormal" style="margin-right: 0.03148em;">k</span></span></span></span></td></tr><tr><td style="text-align: center;">测试集</td><td style="text-align: center;">360</td><td style="text-align: left;">选定 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 0.6944em;"></span><span class="mord mathnormal" style="margin-right: 0.03148em;">k</span></span></span></span> 后，评估最终识别效果</td></tr></tbody></table>

下面的编辑器打乱样本编号，再用三段切片取出对应的图片向量和标签：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
训练集：1078，验证集：359，测试集：360
```

`randperm` 生成不重复的随机排列，三段切片互不重叠。随机种子固定为 42，后面的实验都使用同一份数据划分。待识别图片来自验证集或测试集，邻居始终从训练集中找。

## 用 KNN 识别一张图片

先取验证集中下标为 6 的图片 `x_val[6]` 作为待识别图片 `query`，设置 `k=3`。识别分两步：先算出它和每张训练图片的距离，找出最近的三张；再统计这三张的标签，票数最多的数字就是预测结果。

下面的编辑器分两段完成这两步，每一步的具体做法写在代码注释里。第一段会把待识别图片和三个邻居并排画出，图中的 `y` 表示邻居的标签，`d` 是开平方后的欧氏距离。你可以把 `query_index` 改成 `0～358` 之间的整数，换一张验证图片，观察它会找到哪些邻居：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
邻居标签： [2, 2, 2]
距离： [0.912, 0.982, 1.168]
```

![Notebook output](../原文/资源/abdfcf955cf9cc3fd455.png)

```
0～9 的票数： [0, 0, 3, 0, 0, 0, 0, 0, 0, 0]
预测：2，实际：2
```

默认图片的三个邻居标签都是 `2`，距离分别约为 `0.912`、`0.982`、`1.168`。对照图片，它们上半部分都是一道向右弯的弧线，底部都有一道横线。

票数数组是 `[0, 0, 3, 0, 0, 0, 0, 0, 0, 0]`，数字 2 获得 3 票，所以预测结果是 2，与这张图片的真实标签一致。

多分类中，即使 kkk 是奇数也可能平票，比如三个邻居分别是 1、3、8。这里约定平票时选择较小的数字，`argmax` 返回第一个最大值的位置，正好实现这个规则。

## 看看它认错了哪些数字

只认对一张还不够，我们把同样的距离计算和投票步骤封装成 `predict_one(query, k)`：传入一张图片和邻居数量，返回预测的数字。函数内部仍然从训练集 `x_train` 中找邻居，用 `y_train` 中的标签投票。

对验证集中的每张图片调用这个函数，就得到 359 个预测结果。将它们与实际标签 `y_val` 逐一比较，就能统计答对了多少张，并找出误判的图片下标。

下面的编辑器先评估整个验证集，再取第一张误判图片，展示它的邻居和票数：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
k=3：答对 354/359 张
误判的验证集下标： [41, 97, 155, 162, 224]
```

```
验证集下标：41，实际：8，预测：1
0～9 的票数： [0, 2, 0, 0, 0, 0, 0, 0, 1, 0]
```

![Notebook output](../原文/资源/04eaac1c1a4f3fa9a907.png)

当 k=3k=3k=3 时，答对了 354 张，认错了 5 张。第一张误判图片在验证集中的下标是 `41`，实际写的是 8，算法却预测成了 1。

它的三个邻居如下：

<table><thead><tr><th style="text-align: center;">邻居</th><th style="text-align: center;">标签</th><th style="text-align: center;">距离</th></tr></thead><tbody><tr><td style="text-align: center;">最近的一个</td><td style="text-align: center;">1</td><td style="text-align: center;">1.287</td></tr><tr><td style="text-align: center;">第二个</td><td style="text-align: center;">1</td><td style="text-align: center;">1.318</td></tr><tr><td style="text-align: center;">第三个</td><td style="text-align: center;">8</td><td style="text-align: center;">1.327</td></tr></tbody></table>

数字 1 获得两票，数字 8 获得一票，所以预测为 1。三个距离很接近，但当前投票规则只数票数。

为什么会找到两个 1 呢？对照图片可以看到，这张 8 的笔画挤在中间，两个环不太清楚，而近邻中的 1 也有较宽的笔画。逐像素比较时，它们就可能比较接近。

其实单看这张图片，人眼也很容易把它认成 1。像这样本来就写得模糊的数字，算法认错也情有可原。整体来看，359 张验证图片只认错了 5 张，这个简单的 KNN 已经足够准确。

**KNN 在这里衡量的是对应像素的差异**。同一个数字换一种写法，或者笔画稍微偏移，就可能改变最近邻的排序。

## 改变 k，比较识别效果

[K 近邻算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/) 中说过，可以在验证集上比较不同的 kkk。现在有了真实图片和验证集，就能用数据做这个选择了。

用「预测正确的图片数 / 图片总数」计算**准确率（accuracy）**。下面的编辑器依次尝试 `1、3、5、7、9、15、31`，每次使用相同的训练集和验证集，然后把每个 kkk 对应的准确率画出来：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
k= 1：354/359 = 98.61%
k= 3：354/359 = 98.61%
k= 5：355/359 = 98.89%
k= 7：354/359 = 98.61%
k= 9：353/359 = 98.33%
k=15：346/359 = 96.38%
k=31：334/359 = 93.04%
选定 k： 5
```

![Notebook output](../原文/资源/e90b92ddd4917f6d2d38.png)

```
测试集，k=5：353/360 = 98.06%
```

经过测试，k=5k=5k=5 的验证准确率最高。kkk 继续增加后，更多较远的样本参与投票，验证效果反而下降。

选定 k=5k=5k=5 后，保持训练集不变，预测测试集。360 张测试图片中答对 353 张，测试准确率为 98.06%，是一个不错的成绩。

验证集帮助我们选 kkk，测试集检查选定的方案面对另一批图片时的表现。你可以修改 `candidates` 中 kkk 的取值，看看在验证集上能不能选出更好的 kkk。

到这里，手写数字识别的问题就用 KNN 解决了。无论样本有多少个特征，KNN 的核心并没有变：把样本表示成向量，按距离找到邻居，再让邻居的标签投票。

接下来介绍的 [K-Means 聚类算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans/) 会解决另一类问题：如果没有标签，如何根据数据之间的距离进行合理的分组。
