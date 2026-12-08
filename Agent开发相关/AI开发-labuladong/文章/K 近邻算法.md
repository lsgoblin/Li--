> 原文：[https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/)

# K 近邻算法

> 一句话总结 KNN 不需要训练参数，预测时直接找出距离最近的 k k k 个历史样本，让它们的标签投票决定结果。

前文 [逻辑回归](https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression/) 根据设备温度预测故障概率，需要先训练出权重和偏置，再用学到的公式预测新设备。

我们也可以换一种思路：保留已经检查过的设备记录，遇到新设备时，找出测量值最接近的几条记录，参考它们的状态做判断。

比如，和新设备最接近的三条记录中，两条需要检修，一条正常，那就按多数票预测为「需检修」。

这就是 **K 近邻（K-Nearest Neighbors，KNN）分类**，其中的 kkk 表示参考多少个邻居。它的核心很简单：**找到相似的历史样本，让它们的标签投票**。

## 先准备带标签的历史记录

还是以设备为例，这次除了温度，再加上振动这个特征。下面是 12 条为演示构造的记录，模拟设备在不同工况下的温度和振动组合，以及工程师给出的「正常」或「需检修」标签：

<table><thead><tr><th style="text-align: center;">温度</th><th style="text-align: center;">振动</th><th style="text-align: center;">状态</th></tr></thead><tbody><tr><td style="text-align: center;">50 °C</td><td style="text-align: center;">1.0 mm/s</td><td style="text-align: center;">正常</td></tr><tr><td style="text-align: center;">54 °C</td><td style="text-align: center;">2.4 mm/s</td><td style="text-align: center;">正常</td></tr><tr><td style="text-align: center;">59 °C</td><td style="text-align: center;">1.3 mm/s</td><td style="text-align: center;">正常</td></tr><tr><td style="text-align: center;">64 °C</td><td style="text-align: center;">2.8 mm/s</td><td style="text-align: center;">正常</td></tr><tr><td style="text-align: center;">70 °C</td><td style="text-align: center;">1.2 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">74 °C</td><td style="text-align: center;">2.5 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">78 °C</td><td style="text-align: center;">1.5 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">77 °C</td><td style="text-align: center;">3.2 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">51 °C</td><td style="text-align: center;">4.8 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">55 °C</td><td style="text-align: center;">6.0 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">60 °C</td><td style="text-align: center;">4.5 mm/s</td><td style="text-align: center;">需检修</td></tr><tr><td style="text-align: center;">63 °C</td><td style="text-align: center;">5.7 mm/s</td><td style="text-align: center;">需检修</td></tr></tbody></table>

每条记录的输入是一个二维坐标 x=(温度,振动)x=(\text{温度},\text{振动})x=(温度,振动)，标签 yyy 用 `0` 表示正常、`1` 表示需检修。

把这 12 条记录画在坐标系里，横轴是温度，纵轴是振动，每个点就是一条记录。蓝色表示正常，橙色表示需检修：

12 条设备记录的散点图，横轴是温度，纵轴是振动。4 个蓝色点表示正常，标签 y=0；8 个橙色点表示需检修，标签 y=1。橙色点分布在温度较高或振动较大的区域，点的位置表示输入特征 x，颜色表示标签 y。

比如，`54 °C、2.4 mm/s` 的设备正常，温度相近的 `55 °C、6.0 mm/s` 却需要检修；`70 °C、1.2 mm/s` 的设备振动不大，也被标记为需检修。温度和振动各自提供了一部分信息，我们要结合两者寻找相似记录。

**点的位置表示输入特征 xxx，点的颜色表示标签 yyy**。这里的 yyy 是设备状态的标签，图中的纵轴则是输入特征中的振动。

现在有一台新设备，温度是 `64 °C`，振动是 `3.6 mm/s`。它的标签还不知道，我们要根据上面的历史记录预测。

输入特征用来寻找邻居，邻居的标签用来决定预测结果。样本、特征和标签的关系，可以回看 [机器学习的基本概念](https://labuladong.online/zh/ai-coding/machine-learning/ml-basics/)。

## 第一步：计算距离

怎样判断两台设备是否相似呢？既然每条记录都能看成平面上的一个点，我们就可以计算两点之间的距离。

最常见的是**欧氏距离（Euclidean distance）**，也就是勾股定理中的直线距离。设两个点为 a=(a1,a2)a=(a_1,a_2)a=(a1​,a2​)、b=(b1,b2)b=(b_1,b_2)b=(b1​,b2​)，则：

两个特征分别求差、平方、相加，再开平方，就得到距离。距离越小，两条记录在当前坐标系里越接近。

比如，取 a=(1,1)a=(1,1)a=(1,1)、b=(4,5)b=(4,5)b=(4,5)，把两个点的横向距离和纵向距离画出来，正好组成一个直角三角形：

点 a=(1,1) 与点 b=(4,5) 的横向距离为 3，纵向距离为 4。两条橙色虚线构成直角边，蓝色实线是两点之间的欧氏距离，长度为 5。

两条橙色虚线的长度分别是 ∣b1−a1∣=3|b_1-a_1|=3∣b1​−a1​∣=3 和 ∣b2−a2∣=4|b_2-a_2|=4∣b2​−a2​∣=4，蓝色实线是斜边。根据勾股定理，两点间的距离就是 32+42=5\sqrt{3^2+4^2}=532+42​=5。

计算距离前使用 [特征缩放](https://labuladong.online/zh/ai-coding/machine-learning/ml-basics/) 技巧，温度除以 10，振动保持不变，避免温度的数值过大影响距离的计算：

按这个公式，样本 (64,3.6)(64,3.6)(64,3.6) 和 (64,2.8)(64,2.8)(64,2.8) 就变成了 (6.4,3.6)(6.4,3.6)(6.4,3.6) 和 (6.4,2.8)(6.4,2.8)(6.4,2.8)，两者之间的距离是：

## 第二步：选择邻居并投票

KNN 分类会选出距离最近的 kkk 条记录，让它们投票，票数最多的类别就是预测结果。

假设我们要预测的是 (64,3.6)(64,3.6)(64,3.6)，即温度 `64 °C`、振动 `3.6 mm/s` 的设备状态。

它不在上面的 12 条历史记录中，标签未知。我们取 k=3k=3k=3，按缩放后的坐标计算距离 (64,3.6)(64, 3.6)(64,3.6) 最近的三个点：

1. 64.0 °C, 2.8 mm/s, 距离 0.800, 正常
2. 60.0 °C, 4.5 mm/s, 距离 0.985, 需检修
3. 77.0 °C, 3.2 mm/s, 距离 1.360, 需检修

三个邻居中，正常有 1 票，需检修有 2 票，所以最终预测结果为「需检修」。

这就是 KNN 的整个流程，下面的编辑器包含全部数据和预测代码：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
1. 64.0 °C, 2.8 mm/s, 距离 0.800, 正常
2. 60.0 °C, 4.5 mm/s, 距离 0.985, 需检修
3. 77.0 °C, 3.2 mm/s, 距离 1.360, 需检修
投票：正常 1 票，需检修 2 票
预测结果：需检修
```

![Notebook output](../原文/资源/513e82f9bcc38926cd2d.png)

编辑器画出的图中，圆点是历史记录，颜色表示真实标签；星号是新设备，虚线连接实际参与投票的邻居，默认有三个。横轴使用缩放后的温度，纵轴是振动。

背景色又是怎么算出来的呢？

我们在平面上取了许多位置，把每个位置都当作一台待预测的新设备，分别运行一次 KNN，再按预测类别涂色。两种背景色的交界处就是**决策边界（decision boundary）**。

**KNN 没有预先规定一条直线作为边界，分类区域由历史样本的位置、标签和 kkk 共同决定**。

## KNN 在哪里训练了模型

你可能已经发现，整个预测过程里没有 `loss.backward()`，也没有梯度下降，模型究竟在哪里训练呢？

KNN 直接保存带标签的训练样本，预测时再查找邻居，因此被称为**基于实例的学习（instance-based learning）**。这些历史记录就是它做判断的依据。

逻辑回归把训练数据中的规律压缩到权重和偏置中，预测时计算一次公式。我们这里实现的 KNN 则要在预测时遍历历史记录，计算距离并排序。

所以，KNN 虽然省去了反复调整权重的训练过程，但需要保留训练数据；历史记录越多，这种直接遍历的预测方式计算量也越大。

## K 怎样影响预测结果

kkk 是我们事先选择的**超参数（hyperparameter）**，决定参考多少个邻居。

下面用一组蓝、黄两类样本演示，圆点、星号和背景色的含义与上面相同。固定这些点的位置，只改变 kkk，观察参与投票的邻居和分类区域怎样变化：

k=1k=1k=1 时，只听最近一个邻居的意见，一个孤立的样本也能影响周围的预测。随着 kkk 增大，更多邻居参与投票，单个样本的影响减弱，分类边界通常也会变得更平缓。

但 kkk 也不是越大越好：参考的邻居太多，可能把附近原本不同的类别混在一起，忽略局部规律。如果把所有历史样本都拿来投票，那么无论新样本在哪里，预测结果都会相同。

这与 [过拟合与泛化](https://labuladong.online/zh/ai-coding/machine-learning/ml-overfitting/) 的思路一致：kkk 太小容易追随局部噪声，太大又可能忽略局部规律。实际使用时，可以在验证集上比较不同的 kkk，选择预测效果合适的值。

## 练习：批量完成 KNN 分类

下面这道题会给出多条带标签的训练样本和查询样本，你需要用 Tensor 计算平方欧氏距离，再完成最近邻投票：

一款运动手环通过加速度和角速度特征识别走路、跑步等动作。团队已经积累了一小批带标签的动作片段，希望先用 K 近邻算法为新片段分类，不进行额外训练。

K 近邻算法的原理，可以参考 [K 近邻算法](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/)。

给你训练特征 `train_x`、对应标签 `train_y`、查询特征 `query_x` 和正整数 `k`。请实现函数 `knn_predict`，对每个查询样本完成以下步骤：

1. 计算它与所有训练样本的**平方欧氏距离**；
2. 选择距离最小的 `k` 个训练样本；
3. 返回这些邻居中出现次数最多的类别。

若多个训练样本的距离相同，优先选择在 `train_x` 中下标较小的样本。若多个类别的票数相同，返回类别编号较小的类别。

返回长度为查询样本数的 `int64` 张量。所有类别编号都是非负整数，所有计算均在 CPU 上完成。

**数据范围：**

- `train_x` 的形状为 `(n, d)`，`query_x` 的形状为 `(m, d)`
- `1 <= n <= 64`，`1 <= m, d <= 16`
- `train_y` 的形状为 `(n,)`
- `0 <= train_y[i] <= 20`
- 所有特征均为有限数，且绝对值不超过 `10000`
- `1 <= k <= n`

**示例 1**

```
输入：train_x = [[0.0, 0.0], [1.0, 1.0], [5.0, 5.0], [6.0, 6.0]], train_y = [0, 0, 1, 1], query_x = [[0.5, 0.5], [5.5, 5.5]], k = 3
输出：[0, 1]
```

第一个动作片段更接近类别 `0` 的样本，第二个更接近类别 `1` 的样本。

**示例 2**

```
输入：train_x = [[0.0], [2.0], [4.0], [6.0]], train_y = [2, 1, 2, 1], query_x = [[3.0]], k = 2
输出：[1]
```

距离最近的两个标签为 `1` 和 `2`，各得一票，因此返回较小的类别 `1`。

为什么可以比较平方距离？因为平方根不会改变非负数的大小顺序。只为了找出最近的邻居时，可以省掉开平方；需要展示实际距离时再计算即可。

## 总结

KNN 的预测依据保存在历史样本里。特征缩放决定怎样衡量「相似」，kkk 决定参考多大的邻域，邻居的标签决定最终投票结果。

记住图中的星号和虚线：新设备的位置一变，它参考的邻居就可能变化，分类区域也由这些局部判断拼接而成。

接下来的 [KNN 实战：识别手写数字](https://labuladong.online/zh/ai-coding/machine-learning/ml-knn-digits/) 会把二维设备记录换成真实图片，看看同样的找邻居和投票过程怎样识别手写数字。
