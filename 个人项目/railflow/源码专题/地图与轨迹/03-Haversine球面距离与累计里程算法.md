---
维护日期: 2026-12-26
源码版本: '2907989'
专题: 铁路数据与算法
cssclasses:
  - li-agent-cards
---
# 03 Haversine球面距离与累计里程算法

[[地图与轨迹技术总览|专题总览]] · [[02-多级铁路轨迹匹配算法|← 02]] · [[04-车站坐标投影与路径拟合算法|04 →]]

> [!abstract] 轨迹的第二个坐标系
> 地图上的位置是经纬度。对于一条定向折线，还可以用一个数 $s$ 说明“从起点沿线走了多少米”。后续判断先后关系和裁剪靠的是这个数，不是经度大小，也不是到起点的直线距离。

## 输入和输出

[SegmentGeometryCalculator](../../../../../test/RailFlow/src/backend/src/main/java/com/railflow/geometry/SegmentGeometryCalculator.java#L6-L35) 解释了为什么需要自己算：固定包没有 `shape_dist_traveled`。输入是有序的 `Point(lat, lon)` 数组，输出 `s[i]` 与去重后的顶点一一对应。`Candidate.s` 也使用这条轴，允许位于两个顶点之间。

```mermaid
flowchart TB
  A[按点序读取] --> B[仅合并相邻同坐标]
  B --> C{还剩至少两点吗}
  C -->|否| D[INVALID_SHAPE]
  C -->|是| E[首点里程为零]
  E --> F[计算相邻球面距离]
  F --> G[前缀和数组 s]
  G --> H[站点候选的沿线位置]
```

## 为什么先去重再量距

教学折线 `A → A → B → A → C`。第一次重复只产生零长度边，删除；从 B 返回的 A 则描述了一次新的经过，必须保留。若全局用坐标集合去重，折返会被无声抹去，后续可能得到错误的唯一解。[dedupeAdjacent](../../../../../test/RailFlow/src/backend/src/main/java/com/railflow/geometry/SegmentGeometryCalculator.java#L136-L145) 只比较刚写入的最后一个点，[同坐标两次经过的测试](../../../../../test/RailFlow/src/backend/src/test/java/com/railflow/geometry/SegmentGeometryCalculatorTest.java#L138-L148) 则要求同时保留两个不同的里程位置。

```mermaid
flowchart LR
  A[地点 A · 0 m] -->|1000 m| B[地点 B · 1000 m]
  B -->|折返 1000 m| C[地点 A · 2000 m]
  C -->|500 m| D[地点 C · 2500 m]
  A -. 同一坐标不同里程 .-> C
```

## 从球心角得到距离

设 $\varphi$ 为纬度、$\lambda$ 为经度，**一律先从度转为弧度**。两点在球心张成角 $\theta$，球面余弦关系配合 $1-\cos t=2\sin^2(t/2)$，可把角度差改写成半正矢：

$$
h=\sin^2\frac{\Delta\varphi}{2}+\cos\varphi_1\cos\varphi_2\sin^2\frac{\Delta\lambda}{2}=\sin^2\frac{\theta}{2}
$$

取短弧，乘地球平均半径 $R=6\,371\,008.8\ \mathrm m$：

$$
d=2R\arcsin\bigl(\min(1,\sqrt{h})\bigr),\qquad s_0=0,\quad s_i=s_{i-1}+d(P_{i-1},P_i).
$$

这种写法在相邻点很近时不必对接近 1 的余弦值直接求反余弦。`min` 避免舍入误差把反正弦参数推到 1 以上；它不是用来修复非法坐标的。采用平均半径球面模型，不做椭球大地测量，也不计高程起伏。

```java
static double[] cumulative(List<Point> points) {
    double[] s = new double[points.size()];
    for (int i = 1; i < points.size(); i++) {
        s[i] = s[i - 1] + haversine(points.get(i - 1), points.get(i));
    }
    return s;
}
```

对照 [cumulative 与 haversine](../../../../../test/RailFlow/src/backend/src/main/java/com/railflow/geometry/SegmentGeometryCalculator.java#L147-L163)：Java 新建的 `double[]` 首项默认为 0；循环从 1 开始，长度为 N 的折线有 N−1 条边。前缀和的构造时间、存储都是 $O(N)$。已知两个顶点索引时，区间长度 `s[j]-s[i]` 只需 $O(1)$，前提是已定位到正确的那一次经过。

### 两个量级检查

1. **教学数据**：赤道沿经度向东 0.01°，纬度为零，距离简化成 $R\times0.01\pi/180\approx1111.951$ m。若第二段再走同样距离，第三个点的累计里程约 2223.902 m。这里输入的度和计算用的弧度不可混用。
2. **G531 离线复算**：935 点变 922 点，累计 921 条边得到 1,310,419.523 m。南京南附近去重数组的零基下标 698、699 对应 1,024,245.904 m、1,024,867.881 m；相减约 621.977 m。第 04 篇会在这条边上找投影点。数组最后一点的里程不等于最后一个车站的投影里程，上海虹桥的候选为 1,310,341.178 m。

## 三种“距离”别混用

| 使用位置 | 量纲 | 含义 |
|---|---|---|
| Java `s` | 米 | 顺着历史折线的累计长度 |
| Java `distance` | 米 | 站位到候选点的局部偏移 |
| [浏览器 tourSegments](../../../../../test/RailFlow/src/frontend/terrain-tour.js#L4-L17) | 千米 | 沿裁剪点列、用平均纬度近似计算的播放进度 |

**小结与答辩｜能否把 1024.824 km 当成售票计费里程？** 不能。它来自采样折线长度，弯道采样密度、球面近似和边界投影都会影响结果。算法只把它用作几何位置，不作为票价依据。

---

[用 VS Code 打开核心源码](vscode://file/D:/test/RailFlow/src/backend/src/main/java/com/railflow/geometry/SegmentGeometryCalculator.java:147) · 关联：[[14-三维轨迹播放与相机运动算法|三维轨迹播放与相机运动算法]] · 下一篇：[[04-车站坐标投影与路径拟合算法|车站坐标投影与路径拟合算法]]
