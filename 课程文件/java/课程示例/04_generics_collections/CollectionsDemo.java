import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Queue;
import java.util.Set;
import java.util.TreeSet;

/**
 * 对应 Lec-3.2 第 13~16 页：List、Set、Map、Queue、迭代器与工具算法。
 * 观察：List 保留重复；Set 去重；Map 统计词频；Queue 先进先出。
 * 练习：将 LinkedHashSet 换成 HashSet，思考是否还能依赖打印顺序。
 */
public class CollectionsDemo {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>();
        words.add("java");
        words.add("oop");
        words.add("java");
        words.add("test");
        System.out.println("List 保留重复与顺序：" + words);
        Set<String> unique = new LinkedHashSet<>(words);
        System.out.println("LinkedHashSet 按插入顺序去重：" + unique);
        System.out.println("TreeSet 自动排序：" + new TreeSet<>(words));
        // HashSet / HashMap 不保证遍历顺序；自定义键要正确实现 equals 与 hashCode。
        Map<String, Integer> counts = new LinkedHashMap<>();
        for (String word : words) {
            counts.merge(word, 1, Integer::sum); // 已存在就加 1，否则从 1 开始。
        }
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            System.out.println(entry.getKey() + " 出现 " + entry.getValue() + " 次");
        }
        System.out.println("不存在的键默认值：" + counts.getOrDefault("spring", 0));

        Iterator<String> iterator = words.iterator();
        while (iterator.hasNext()) {
            if (iterator.next().equals("oop")) { iterator.remove(); }
        } // 不在增强 for 循环里直接调用 words.remove。
        Collections.sort(words);
        System.out.println("删除 oop 后排序：" + words);
        System.out.println("java 出现次数：" + Collections.frequency(words, "java"));
        Queue<String> queue = new ArrayDeque<>();
        queue.offer("小李");
        queue.offer("小王");
        System.out.println("队首：" + queue.peek());
        System.out.println("先出队：" + queue.poll());
        System.out.println("后出队：" + queue.poll());
        System.out.println("空队列 poll 返回：" + queue.poll());
        // Map 属于独立的接口层次，不是 Collection 的子接口。
    }
}
