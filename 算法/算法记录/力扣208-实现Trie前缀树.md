# 力扣 208：实现 Trie（前缀树）

- 日期：2026-11-03
- 算法模式：前缀树、字符串
- 字符范围：小写英文字母 `a`～`z`

## 核心思路

把字符串拆成字符逐层存储，相同前缀共用一段路径。根节点不代表字符，从根节点走到某个节点的路径代表一个前缀。

每个节点只需要保存：

- `children[26]`：通过字符找到对应的子节点，字符 `c` 对应下标 `c - 'a'`。
- `isEnd`：是否有一个完整单词在当前节点结束。

```cpp
struct TrieNode {
    TrieNode* children[26]{}; // 全部初始化为 nullptr
    bool isEnd = false;
};

// Trie 类的成员：先创建根节点，再执行下面三个操作。
TrieNode* root = new TrieNode();
```

## 插入 insert：没有路就创建，已有路就复用

1. 用 `cur` 指向根节点。
2. 遍历单词：如果对应的子节点不存在，创建新节点；然后移动到该子节点。
3. 所有字符处理完后，把当前节点的 `isEnd` 设为 `true`。

```cpp
void insert(string word) {
    TrieNode* cur = root;

    for (auto c : word) {
        int index = c - 'a';
        if (cur->children[index] == nullptr) {
            cur->children[index] = new TrieNode();
        }
        cur = cur->children[index];
    }

    cur->isEnd = true;
}
```

本次卡住的位置是创建子节点：`cur->children[index] = new TrieNode();`。`new TrieNode()` 创建一个节点，返回的指针存进父节点的对应位置。

## 查询 search 与 startsWith 的区别

两者都从根节点出发，按字符向下走，途中找不到子节点就返回 `false`。

| 操作 | 全部字符匹配后的返回值 | 原因 |
| --- | --- | --- |
| `search(word)` | `cur->isEnd` | 路径存在，还需要确认这里是完整单词的结尾 |
| `startsWith(prefix)` | `true` | 只要求前缀路径存在 |

```cpp
bool search(string word) {
    TrieNode* cur = root;

    for (auto c : word) {
        int index = c - 'a';
        if (cur->children[index] == nullptr) {
            return false;
        }
        cur = cur->children[index];
    }

    return cur->isEnd;
}

bool startsWith(string prefix) {
    TrieNode* cur = root;

    for (auto c : prefix) {
        int index = c - 'a';
        if (cur->children[index] == nullptr) {
            return false;
        }
        cur = cur->children[index];
    }

    return true;
}
```

## 最小例子

只插入 `apple` 时：

```text
root → a → p → p → l → e（isEnd = true）

search("apple")   → true
search("app")     → false：路径存在，但 p 处没有结束标记
startsWith("app") → true：前缀路径存在
startsWith("ape") → false：第二层 p 后面没有 e
```

再插入 `app`：复用已有的 `a → p → p`，把最后一个 `p` 的 `isEnd` 设为 `true`，此时 `app` 和 `apple` 都存在。

## 关键易错点

- 子指针必须初始化为 `nullptr`，根节点也必须提前创建。
- 插入时，只有子节点不存在才 `new`，否则会覆盖已有路径。
- 无论节点是新建还是已有，都要执行 `cur = cur->children[index]`。
- `cur->isEnd = true` 放在插入循环外，否则会把沿途的每个前缀都标记为完整单词。
- `startsWith` 的 `return true` 放在循环外，保证所有字符都匹配完成。
- `search` 要检查 `isEnd`；`startsWith` 不需要检查。
- 重复插入同一个单词不会新增路径，只会再次设置结束标记。

## 复杂度

- 单次插入、查询单词、查询前缀：时间均为 `O(L)`，`L` 为当前字符串的长度。
- 插入单词时最多新增 `L` 个节点；查询时只使用一个指针，辅助空间为 `O(1)`。
- 整棵树空间为 `O(S)`，`S` 为所有插入字符串的长度之和；每个节点的 26 个子指针属于固定常数开销。
