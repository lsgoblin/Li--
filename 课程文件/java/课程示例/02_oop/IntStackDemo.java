import java.util.ArrayList;
import java.util.NoSuchElementException;

/**
 * 对应 Lec-2 第 18 页 Practice 2：整数栈与内部类迭代器。
 * 观察：先压入 10、20、30，pop 返回 30（后进先出）。
 * 练习：在空栈上 pop，预测异常；尝试 reset 后再次遍历。
 */
public class IntStackDemo {
    public static void main(String[] args) {
        Stack stack = new Stack();
        stack.push(10);
        stack.push(20);
        stack.push(30);
        System.out.println("弹出栈顶：" + stack.pop());
        Stack.StackIterator iterator = stack.new StackIterator();
        while (iterator.hasNext()) {
            System.out.println("从栈顶遍历：" + iterator.next()); // 20、10。
        }
        iterator.reset();
        System.out.println("重置后第一项：" + iterator.next());
        stack.clear();
        System.out.println("清空后大小：" + stack.size());
        // 教学约定：遍历期间不修改栈；实际项目通常使用 ArrayDeque。
    }

    static class Stack {
        private final ArrayList<Integer> values = new ArrayList<>();
        void push(int x) { values.add(x); }
        int pop() {
            if (values.isEmpty()) {
                throw new NoSuchElementException("空栈不能弹出");
            }
            return values.remove(values.size() - 1);
        }
        int size() { return values.size(); }
        void clear() { values.clear(); }

        class StackIterator { // 能直接访问其所属 Stack 对象的 private values。
            private int index = values.size() - 1;
            void reset() { index = values.size() - 1; }
            boolean hasNext() { return index >= 0; }
            int next() {
                if (!hasNext()) {
                    throw new NoSuchElementException("没有更多元素");
                }
                return values.get(index--);
            }
        }
    }
}
