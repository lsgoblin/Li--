> 原文：[https://labuladong.online/zh/ai-coding/machine-learning/ml-softmax/](https://labuladong.online/zh/ai-coding/machine-learning/ml-softmax/)

# 多分类问题：Softmax 回归

> 一句话总结 softmax 回归是 逻辑回归 的多分类版本：给每个类别各算一个分数，用 softmax 转换成加起来等于 1 的概率，再用交叉熵训练；只有两个类别时，softmax 就是 sigmoid，交叉熵就是二元交叉熵。 LLM 是怎么预测下一个 token 的 中，模型输出下一个 token 的最后一步也是 softmax，只不过类别换成了词表里的所有 token。

[实战：逻辑回归识别涂鸦](https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression-doodles/) 训练的模型只回答一个问题：这张涂鸦是苹果，还是香蕉？这是典型的二分类任务。

[Quick, Draw!](https://quickdraw.withgoogle.com/) 游戏里的 AI 要做的事情难得多：它要在几百个类别中猜出你画的是什么，而且是你一边画，它一边猜。

像这样从多个类别中选出一个的任务，叫做**多分类（multiclass classification）**。

本文从 Quick, Draw! 数据集中挑出 5 个类别：苹果、埃菲尔铁塔、汽车、棒棒糖和 T 恤，用 **softmax 回归（softmax regression）**来区分它们。

softmax 回归也叫多项逻辑回归，是逻辑回归的多分类版本：它给每个类别算出一个概率，5 个概率加起来等于 1。

其中把分数转换成这组概率的那一步，用的是 softmax 函数，它的地位和逻辑回归中的 sigmoid 一样。

训练好的模型在 1500 张新涂鸦上能认对 96.4%。我们还会把涂鸦一笔一笔地交给它，看它怎样「边画边猜」：

## 五类涂鸦

本文的涂鸦同样来自 Google 的 [Quick, Draw! 数据集](https://github.com/googlecreativelab/quickdraw-dataset)，苹果、埃菲尔铁塔、汽车、棒棒糖、T 恤五个类别各随机取 1500 张，一共 7500 张。

和逻辑回归识别涂鸦时一样，每个类别按 100 行 15 列拼成一张大图，放在编辑器的 `data` 目录下，比如 `data/lollipops.png` 就是 1500 张棒棒糖。

下面的编辑器读取这 5 张大图，把它们切回一张张 28×28 的涂鸦，缩放到 0～1 之间，再从每个类别取 6 张画出来：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
特征 x： (7500, 784) 标签 y： (7500,)
第 0、1500、3000、4500、6000 张涂鸦的标签： [0, 1, 2, 3, 4]
```

![Notebook output](../原文/资源/1134a7e16ed1bf3004dd.png)

读取之后，`x` 的形状是 `(7500, 784)`：7500 张涂鸦，每张展开成 784 个特征，这和逻辑回归识别涂鸦时一样。

变化主要在标签上：二分类的标签只有 `1` 和 `0`；这次有 5 个类别，标签 `y` 是 `0`～`4` 这 5 个整数，依次表示苹果、埃菲尔铁塔、汽车、棒棒糖和 T 恤。

## 给每个类别打一个分

逻辑回归给每张涂鸦算一个分数：

再用 sigmoid 把它转成苹果的概率：

一个分数只能表达「有多像苹果」这一件事。

现在有 5 个类别，最直接的做法是给每个类别都配一组权重，各算一个分数 zkz_kzk​：

zkz_kzk​ 越大，说明模型越倾向于认为这张涂鸦属于第 kkk 类。

在我们的例子中，z0z_0z0​ 到 z4z_4z4​ 依次是苹果、埃菲尔铁塔、汽车、棒棒糖和 T 恤的分数，下标和标签 `0`～`4` 一一对应。比如一张棒棒糖涂鸦的标签是 `3`，训练好的模型应该让 z3z_3z3​ 比另外 4 个分数都大。

这 5 个分数就是 [逻辑回归](https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression/) 中介绍过的 logit，多个分数放在一起就叫做 **logits**。

写代码时，把 5 组权重并排放成一个 784 行 5 列的矩阵 `weights`，5 个偏置放进一个长度为 5 的向量 `bias`，一共 784×5+5=3925784\times5+5=3925784×5+5=3925 个参数。`x @ weights + bias` 就能一次算出每张涂鸦的 5 个分数。输入全部 7500 张涂鸦，得到的就是一个 7500 行 5 列的分数表。

下面的编辑器先随机取一组权重，看看这几个张量的形状，再打印其中一张棒棒糖涂鸦的 5 个分数：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
x: (7500, 784)
weights: (784, 5)
bias: (5,)
scores: (7500, 5)
```

```
apple: 0.0156
Eiffel Tower: -0.0748
car: 0.2179
lollipop: 0.0660
T-shirt: -0.1867
```

`scores` 的每一行就是一张涂鸦的 5 个分数。现在的权重还是随机数，这些分数没有意义，所以这张棒棒糖得分最高的反而是汽车。

训练要做的，就是调整这 3925 个参数，让每张涂鸦在正确类别上的分数最高。训练好之后，预测就很简单了：哪个类别的分数最高，就判为哪一类。

但分数可正可负，加起来也不等于 1，不能直接当成概率。训练模型要用到概率，边画边猜时我们也想知道模型有几成把握，所以还要把分数转换成概率。

## 把分数变成概率

### softmax 函数

sigmoid 只能处理一个分数，多个分数要转成概率，用的是 **softmax** 函数：先给每个分数取指数，再除以所有指数的总和。

假设模型给一张涂鸦打出了下面这 5 个分数，按公式计算：

<table><thead><tr><th style="text-align: center;">类别</th><th style="text-align: center;">分数 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>z</mi></mrow><annotation encoding="application/x-tex">z</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 0.4306em;"></span><span class="mord mathnormal" style="margin-right: 0.04398em;">z</span></span></span></span></th><th style="text-align: center;"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>e</mi><mi>z</mi></msup></mrow><annotation encoding="application/x-tex">e^{z}</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 0.6644em;"></span><span class="mord"><span class="mord mathnormal">e</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height: 0.6644em;"><span style="top: -3.063em; margin-right: 0.05em;"><span class="pstrut" style="height: 2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right: 0.04398em;">z</span></span></span></span></span></span></span></span></span></span></span></span></th><th style="text-align: center;">概率 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi></mrow><annotation encoding="application/x-tex">p</annotation></semantics></math></span><span aria-hidden="true" class="katex-html"><span class="base"><span class="strut" style="height: 0.625em; vertical-align: -0.1944em;"></span><span class="mord mathnormal">p</span></span></span></span></th></tr></thead><tbody><tr><td style="text-align: center;">苹果</td><td style="text-align: center;">1.0</td><td style="text-align: center;">2.718</td><td style="text-align: center;">0.086</td></tr><tr><td style="text-align: center;">埃菲尔铁塔</td><td style="text-align: center;">3.0</td><td style="text-align: center;">20.086</td><td style="text-align: center;">0.636</td></tr><tr><td style="text-align: center;">汽车</td><td style="text-align: center;">-1.0</td><td style="text-align: center;">0.368</td><td style="text-align: center;">0.012</td></tr><tr><td style="text-align: center;">棒棒糖</td><td style="text-align: center;">2.0</td><td style="text-align: center;">7.389</td><td style="text-align: center;">0.234</td></tr><tr><td style="text-align: center;">T 恤</td><td style="text-align: center;">0.0</td><td style="text-align: center;">1.000</td><td style="text-align: center;">0.032</td></tr></tbody></table>

5 个 eze^{z}ez 加起来约等于 31.561，每个 eze^{z}ez 除以它，就得到了最后一列的概率。

从这张表能看出 softmax 的三个特点：

- eze^{z}ez 总是正数，所以每个概率都在 0 和 1 之间，加起来正好等于 1。汽车的分数是负数，概率也只是很小，不会变成负数。
- 分数越高，概率越大，大小顺序不变。所以按概率选类别和按分数选类别，结果完全一样。
- 概率只取决于分数之间的差值。例如埃菲尔铁塔比棒棒糖高 1 分，它的概率就是棒棒糖的 e1≈2.718e^{1}\approx2.718e1≈2.718 倍：0.636÷0.234≈2.7180.636\div0.234\approx2.7180.636÷0.234≈2.718。

第三点意味着，**把 5 个分数同时加上或减去同一个数 ccc，算出来的概率不变**，因为分子和分母同时乘上了 ece^{c}ec。后面推导 sigmoid 和避免溢出，都会用到这个性质。

softmax 和逻辑回归中的 sigmoid 是什么关系？只看两个类别就清楚了。

比如只区分苹果（标签 0）和埃菲尔铁塔（标签 1），两个分数分别是 z0z_0z0​ 和 z1z_1z1​。逻辑回归算的是标签 1 的概率，用 softmax 来算就是：

根据前面的第三个特点，两个分数同时减去 z0z_0z0​，概率不变：

这样苹果的分数变成了 0，埃菲尔铁塔的分数变成了 z1−z0z_1-z_0z1​−z0​。把 z1−z0z_1-z_0z1​−z0​ 记作 zzz，再把分子和分母同时除以 eze^{z}ez：

得到的正是 sigmoid。

也就是说，两个类别时，真正起作用的只有分数之差 z=z1−z0z=z_1-z_0z=z1​−z0​。逻辑回归干脆只算这一个数：它的分数 zzz 就是埃菲尔铁塔比苹果高出的分数，苹果的分数相当于固定为 0。

所以逻辑回归就是只有两个类别的 softmax 回归，softmax 则是 sigmoid 在多个类别上的推广。

### 避免数值溢出

按公式直接计算 softmax 有一个隐患：eze^{z}ez 增长得非常快，分数稍微大一点，结果就会超出计算机能表示的范围。

PyTorch 默认使用的 float32 类型，最大只能表示约 3.4×10383.4\times10^{38}3.4×1038，而 e89e^{89}e89 就已经超过了它，计算结果会变成无穷大 `inf`。分子和分母都是 `inf` 时，相除得到的是 `nan`（not a number），整组概率都失效了。如果换成精度更低的 float16，最大只能表示 65504，分数超过 11 就会溢出。

解决办法要用到前面的第三个特点：先把每个分数都减去其中的最大值，再计算 softmax。

这样算出的概率不变，但最大的分数变成了 0，其余分数都是负数，每个 eze^{z}ez 都不超过 1，不会再溢出。分母里至少有一个 e0=1e^{0}=1e0=1，也不会出现除以 0 的情况。

以上面的表格为例，最大的分数是埃菲尔铁塔的 3.0，每个分数都减去 3.0 之后变成 -2、0、-4、-1、-3，算出的概率和表格最后一列完全一样。

PyTorch 的 `torch.softmax` 在内部就做了这个处理。自己实现 softmax 时，先减去最大值也是标准做法。

下面这道题要求你实现数值稳定的 softmax：

一个图像分类服务会为每张图片输出一组原始分数，例如“猫”“狗”“其他”三个类别各有一个分数。产品界面需要把这些分数转换成总和为 `1` 的概率，才能展示模型更倾向于哪个类别。

模型给出的原始分数可能非常大或非常小，直接计算指数会产生无穷大或被舍入成 `0`，让整组概率失效。Softmax 可以完成从分数到概率的转换，但实现时必须处理这个数值稳定性问题。

softmax 的计算过程和减去最大值避免溢出的原理，可以参考 [多分类问题：Softmax 回归](https://labuladong.online/zh/ai-coding/machine-learning/ml-softmax/)。

本题把分类服务简化为一个一维或二维的 `float32` 张量 `x`：一维张量表示一个样本的类别分数；二维张量可以表示一批样本，`dim` 指定哪一维对应待归一化的类别。请实现函数 `safe_softmax`，沿 `dim` 计算 Softmax，并返回与 `x` 形状相同的张量。

对于 `dim` 上的一组元素 x1,x2,…,xnx_1, x_2, \ldots, x_nx1​,x2​,…,xn​，Softmax 定义为：

直接计算指数可能发生上溢或下溢。你的实现必须采用数值稳定的等价形式：先减去该维度上的最大值，再计算指数和归一化。

返回值必须满足：

- 形状和 `x` 相同；
- 每个元素均为有限值；
- 沿 `dim` 的每组元素之和约等于 `1`。

**数据范围：**

- `x.dim()` 为 `1` 或 `2`
- `1 <= x.numel() <= 4096`
- `-10000 <= x[i] <= 10000`
- `x` 中的元素均为有限数
- `dim` 是 `x` 的合法正维度或负维度索引

**示例 1**

```
输入：x = [1.0, 2.0, 3.0], dim = 0
输出：[0.09003057, 0.24472848, 0.66524094]
```

这三个数可以看作一张图片对应三个类别的原始分数。转换后，第三个类别的概率最高，三个概率之和为 `1`。

**示例 2**

```
输入：x = [[1000.0, 1001.0], [2.0, 2.0]], dim = 1
输出：[[0.26894143, 0.73105860], [0.5, 0.5]]
```

这里每一行表示一个样本。第一行虽然包含很大的分数，但两个类别的相对差距只有 `1`；稳定实现仍能得到合理概率。第二行的两个类别分数相同，因此各获得 `0.5` 的概率。

## 交叉熵损失

有了概率，就可以衡量预测的好坏了。先回顾 [逻辑回归](https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression/) 中的二元交叉熵：

还是只区分苹果（标签 0）和埃菲尔铁塔（标签 1）。ppp 是模型给标签 1 的概率，也就是 p1p_1p1​；1−p1-p1−p 是标签 0 的概率，也就是 p0p_0p0​。

真实标签 y=1y=1y=1 时，损失只剩 −log⁡p1-\log p_1−logp1​；y=0y=0y=0 时，只剩 −log⁡p0-\log p_0−logp0​。两种情况其实是同一件事：**找到模型给正确类别的概率，取 −log⁡-\log−log**，写成一个式子就是 −log⁡py-\log p_y−logpy​。

多分类照样这么算。设一张涂鸦的真实类别是 yyy，模型给这个类别的概率是 pyp_ypy​，损失就是：

这叫**交叉熵（cross-entropy）**损失，二元交叉熵就是它在两个类别时的特例。训练时，对所有涂鸦的损失求平均。

比如一张棒棒糖涂鸦，模型给棒棒糖的概率是 0.9，损失是 −log⁡0.9≈0.105-\log0.9\approx0.105−log0.9≈0.105；如果只给了 0.1，损失就是 −log⁡0.1≈2.303-\log0.1\approx2.303−log0.1≈2.303。正确类别的概率越接近 1，损失越接近 0；越接近 0，损失越大。

公式里只有正确类别的概率，那其他 4 个类别呢？它们同样会受影响：5 个概率加起来等于 1，正确类别的概率变大，其他类别的概率就必须变小。

PyTorch 的 `torch.nn.CrossEntropyLoss` 把 softmax 和交叉熵合在一起计算：输入每张涂鸦的 5 个分数和真实类别，直接得到平均损失，内部同样做了防止溢出的处理。

下面这道题要求你实现一批样本的交叉熵损失，同样要注意数值稳定：

一家快递分拣中心正在训练图片分类模型，根据包裹照片判断它属于文件、服装还是易碎品。每轮训练后，模型会为每张图片输出一组类别分数，而人工标注给出了正确类别。训练程序需要用一个数值衡量这一批预测与正确答案相差多远，才能继续调整模型参数。

多分类交叉熵会重点惩罚模型没有给正确类别足够置信度的情况，是分类模型最常用的训练损失之一。本题只实现它的核心计算，不涉及反向传播、类别权重或标签平滑。

交叉熵损失的含义和计算方法，可以参考 [多分类问题：Softmax 回归](https://labuladong.online/zh/ai-coding/machine-learning/ml-softmax/)。

给你一个二维 `float32` 张量 `logits` 和一个一维 `int64` 张量 `targets`。`logits` 的每一行表示一张图片，每一列表示一个类别；`targets[i]` 是第 iii 张图片的正确类别下标。请实现函数 `cross_entropy_loss`，返回这一批样本的平均损失。

设 `logits` 的形状为 `[batch_size, num_classes]`。第 iii 个样本的损失为：

最终返回：

其中 BBB 是批次大小，CCC 是类别数。

你的实现必须使用数值稳定的计算方式，不能先直接对原始 `logits` 求指数；即使正确类别的概率小到 float32 无法表示，也要返回正确的有限损失。题目不包含类别权重、标签平滑、忽略下标或可选的归约方式。

**数据范围：**

- `logits.dim() == 2`
- `targets.dim() == 1`
- `1 <= batch_size <= 32`
- `2 <= num_classes <= 64`
- `targets.shape[0] == batch_size`
- `0 <= targets[i] < num_classes`
- `-10000 <= logits[i][j] <= 10000`
- `logits` 中的元素均为有限数

**示例 1**

```
输入：logits = [[2.0, 1.0, 0.0], [0.0, 1.0, 2.0]], targets = [0, 2]
输出：0.40760595
```

可以把两行看作两张包裹图片：第一张的正确类别是 `0`，第二张是 `2`。模型都把最高分给了正确类别，因此两张图片的损失都较小，平均值约为 `0.40760595`。

**示例 2**

```
输入：logits = [[1000.0, 999.0]], targets = [1]
输出：1.31326163
```

模型给类别 `0` 的分数比正确类别 `1` 高了 `1`，所以这次预测会产生较大的损失。虽然两个原始分数都接近 `1000`，稳定计算仍能得到有限结果。

## 训练模型

和逻辑回归识别涂鸦时一样，先把 7500 张涂鸦打乱，按 6:2:2 分成三份：

<table><thead><tr><th style="text-align: center;">数据</th><th style="text-align: center;">涂鸦数量</th><th style="text-align: left;">用途</th></tr></thead><tbody><tr><td style="text-align: center;">训练集</td><td style="text-align: center;">4500</td><td style="text-align: left;">计算损失、更新参数</td></tr><tr><td style="text-align: center;">验证集</td><td style="text-align: center;">1500</td><td style="text-align: left;">观察模型在没见过的涂鸦上的损失</td></tr><tr><td style="text-align: center;">测试集</td><td style="text-align: center;">1500</td><td style="text-align: left;">训练结束后，评估最终效果</td></tr></tbody></table>

训练代码也几乎不用改：784 个权重变成 784 行 5 列的权重矩阵，1 个偏置变成 5 个，损失函数从 `BCEWithLogitsLoss` 换成 `CrossEntropyLoss`。学习率还是 0.2，训练 500 步：

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
训练集： (4500, 784) 验证集： (1500, 784) 测试集： (1500, 784)
```

```
step   0：训练集交叉熵 = 1.6094，验证集交叉熵 = 1.6094
step  20：训练集交叉熵 = 0.3033，验证集交叉熵 = 0.3173
step 100：训练集交叉熵 = 0.1690，验证集交叉熵 = 0.1902
step 500：训练集交叉熵 = 0.1076，验证集交叉熵 = 0.1485
```

```
训练集准确率：97.4%
验证集准确率：96.0%
测试集准确率：96.4%
```

![Notebook output](../原文/资源/d186a96fed22ca8e94e7.png)

```
测试集的混淆矩阵（行是真实类别，列是预测类别）
                     apple Eiffel Tower          car     lollipop      T-shirt
        apple          274            3            7            0            4
 Eiffel Tower            0          316            5            4            2
          car            1            2          303            2            4
     lollipop            1            2            0          281            4
      T-shirt            2            0            9            2          272
```

训练开始时，所有参数都是 0，每张涂鸦的 5 个分数都是 0，softmax 之后每个类别的概率都是 1/5=0.21/5=0.21/5=0.2，所以训练集和验证集的损失都是 −log⁡0.2≈1.6094-\log0.2\approx1.6094−log0.2≈1.6094。

到第 500 步，训练集的损失降到了 `0.1076`，验证集降到了 `0.1485`。三份数据上的准确率如下：

<table><thead><tr><th style="text-align: center;">数据</th><th style="text-align: center;">准确率</th></tr></thead><tbody><tr><td style="text-align: center;">训练集</td><td style="text-align: center;">97.4%</td></tr><tr><td style="text-align: center;">验证集</td><td style="text-align: center;">96.0%</td></tr><tr><td style="text-align: center;">测试集</td><td style="text-align: center;">96.4%</td></tr></tbody></table>

代码最后统计了测试集上的混淆矩阵。[分类模型的评估](https://labuladong.online/zh/ai-coding/machine-learning/ml-classification-metrics/) 中的混淆矩阵是 2 行 2 列，有 5 个类别时，它就变成 5 行 5 列：第 iii 行第 jjj 列表示真实类别是 iii、被判成 jjj 的涂鸦数量。

对角线上是判对的，其余位置都是判错的。判错最多的是 T 恤被判成汽车，有 9 张；其次是苹果被判成汽车，有 7 张，其他位置都只有零星几张。

## 模型学到了什么

逻辑回归只有一组权重，可以画成一张权重图。现在每个类别都有自己的 784 个权重，也就是权重矩阵的一列，所以能画出 5 张权重图。

每张图的读法和 [实战：逻辑回归识别涂鸦](https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression-doodles/) 中的权重图一样：红色的位置有笔画时，会给这个类别加分；蓝色的位置有笔画时，会给这个类别减分。

![](../原文/资源/db337e01106d3f1d10a7.svg)

![Notebook output](../原文/资源/0101957b8d194ca19766.png)

5 张图都能看出各自类别的样子：

- 埃菲尔铁塔：一个 A 字形，底部两个角偏红，那是塔的两条腿常画的位置。
- 汽车：中间一条横着的红色宽带，正是车身的位置。
- 棒棒糖：顶部的圆弧最红，中间还有一根竖着的红条，就是糖和棍子。
- T 恤：左上角和右上角偏红，是两只袖子。
- 苹果：底部的圆弧颜色最深，中间偏蓝，因为苹果的中间通常是空白。

蓝色的区域同样是学出来的。比如棒棒糖的左下角和右下角偏蓝，那里很少有棒棒糖的笔画，却经常出现埃菲尔铁塔的腿和汽车的轮子。

前面讲过，交叉熵训练在提高正确类别概率的同时，会压低其他类别的概率。一个位置经常出现别的类别的笔画，训练时就会一次次压低这个类别的分数，最后在它的权重图上变成蓝色。

## 边画边猜

前面训练和测试用的都是画完的涂鸦，现在来看边画边猜。

Quick, Draw! 数据集除了图片，还保存了每张涂鸦的**笔画**：按画的先后顺序，记录每一笔经过的一串坐标点。`data` 目录下的 5 张大图，就是用这些笔画画出来的。

`data/test-strokes.json` 保存了测试集中 1500 张涂鸦的笔画。有了笔画，就可以只画第 1 笔、前 2 笔……一直到画完，每多画一笔，就把当前的涂鸦交给模型，看看它给 5 个类别的概率。

模型训练时只见过画完的涂鸦，没见过画到一半的样子。它做的事情和之前完全一样：看哪些位置有笔画，给每个类别打分，再用 softmax 转成概率。

![](../原文/资源/db337e01106d3f1d10a7.svg)

```
测试集第 1227 张涂鸦是 lollipop，一共 3 笔
第 1 笔经过的点： [(106, 116), (105, 255)]
第 2 笔经过的点： [(110, 115), (121, 119), (136, 119), (165, 113), (176, 104), (185, 91), (193, 66), (191, 52), (180, 24), (155, 5), (136, 0), (113, 0), (79, 16), (61, 46), (61, 83), (78, 108), (110, 124)]
第 3 笔经过的点： [(115, 62), (124, 51), (135, 50), (143, 58), (141, 71)]
```

```
测试集第 1227 张的逐笔预测过程（真实类别：lollipop）
```

![Notebook output](../原文/资源/8bf2115e2946cf833d30.png)

```
测试集第 158 张的逐笔预测过程（真实类别：car）
```

![Notebook output](../原文/资源/81f17fe3e616757543b1.png)

编辑器先打印了测试集第 1227 张涂鸦的笔画。它是一根棒棒糖，一共 3 笔。

第 1 笔只有两个点，从 (106, 116) 画到 (105, 255)，是一根竖线，因为数据集对笔画做过简化，直线只保留起点和终点。第 2 笔的 17 个点围成画面上半部分的一个圆。

`draw` 函数把每一笔的点按顺序连成线，画到 28×28 的图上。只画前几笔，得到的就是画到一半的涂鸦。

后面的图中，上面一行是每画完一笔时模型看到的涂鸦，下面一行是模型给 5 个类别的概率，橙色是概率最高的类别。

只画一根竖线时，这根线落在铁塔权重图中间的红色区域，埃菲尔铁塔的概率最高，但也只有 0.41，其余概率分散在另外几个类别上。补上顶上的圆，正好落在棒棒糖权重图最红的圆弧上，棒棒糖的概率一下子变成 1.00。

第 158 张汽车是先画轮子的。两个轮子一左一右，位置和铁塔的两条腿差不多，模型在汽车和埃菲尔铁塔之间犹豫（0.43 对 0.41），画出车身后才确定是汽车。

这就是 softmax 输出一组概率的意义：笔画少的时候，信息不够，概率分散在几个类别上，模型相当于在说「可能是这个，也可能是那个」；笔画越多，证据越明确，概率就集中到一个类别上。

反过来，这 5 个概率加起来永远等于 1。哪怕只画了一根线，模型也必须把 100% 分给这 5 个类别，它没法回答「哪个都不像」。

你可以修改 `guess` 中的下标，看看其他测试涂鸦是怎样被一笔一笔猜出来的。

## 总结

softmax 回归在逻辑回归的基础上只改了三处：一个分数变成每个类别各一个分数，sigmoid 换成 softmax，二元交叉熵换成交叉熵。

同样的结构，你在 [LLM 是怎么预测下一个 token 的](https://labuladong.online/zh/ai-coding/basics/llm-token-prediction/) 中已经见过：LLM 的最后一步，就是给词表里的十几万个 token 各打一个分，用 softmax 转成概率，再选出下一个 token。训练时用的也是交叉熵，正确的下一个 token 概率越大，损失越小。
