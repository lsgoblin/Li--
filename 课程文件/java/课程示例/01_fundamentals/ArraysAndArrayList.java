import java.util.ArrayList;
import java.util.Arrays;

/**
 * 对应 Lec-1 第 20~24 页：数组、复制、二维数组、ArrayList。
 * 观察：数组赋值共享对象；copyOf 才创建新的一维数组。
 * 练习：增加一个分数，比较数组的 length 和列表的 size()。
 */
public class ArraysAndArrayList {
    public static void main(String[] args) {
        int[] scores = {90, 70, 80}; // 下标从 0 开始，最后一个是 length - 1。
        int[] alias = scores;
        alias[0] = 99;
        System.out.println("赋值后原数组也变了：" + Arrays.toString(scores));
        int[] copy = Arrays.copyOf(scores, scores.length);
        copy[0] = 0;
        System.out.println("修改副本后原数组：" + Arrays.toString(scores));

        int[] target = new int[3]; // 元素默认是 0。
        System.arraycopy(scores, 0, target, 0, scores.length);
        System.out.println("arraycopy 内容相等：" + Arrays.equals(scores, target));
        Arrays.sort(target);
        System.out.println("升序排列：" + Arrays.toString(target));
        System.out.println("80 的下标：" + Arrays.binarySearch(target, 80)); // 1，二分查找前要排序。
        System.out.println("区间 [0, 2)：" + Arrays.toString(Arrays.copyOfRange(target, 0, 2)));
        Arrays.fill(copy, 6);
        System.out.println("统一填充：" + Arrays.toString(copy));

        int[][] rows = {{1, 2}, {3, 4, 5}}; // Java 的二维数组每行长度可以不同。
        for (int[] row : rows) {
            System.out.println("一行：" + Arrays.toString(row));
        }
        int[][] shallowCopy = rows.clone(); // 只复制最外层，内部的行仍共享。
        shallowCopy[0][0] = 100;
        System.out.println("二维浅复制影响原行：" + rows[0][0]);

        ArrayList<Integer> list = new ArrayList<>(); // 泛型不能写 int，使用包装类 Integer。
        list.add(90);
        list.add(70);
        list.add(80);
        list.set(1, 75);
        System.out.println("列表首项/长度：" + list.get(0) + "/" + list.size());
        list.remove(Integer.valueOf(90)); // 按值删除；remove(0) 则按下标删除。
        System.out.println("删除 90：" + list);
        System.out.println("包含 80：" + list.contains(80) + "；下标：" + list.indexOf(80));
        list.clear();
        System.out.println("清空后为空：" + list.isEmpty());
    }
}
