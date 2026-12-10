package com.example.jmscalc.cli;

import java.util.ArrayList;
import java.util.List;

/**
 * 极简控制台表格：按“显示宽度”对齐，中文算 2 列。
 *
 * <p>不引第三方表格库，保持依赖最少。</p>
 */
public final class ConsoleTable {

    private final String[] headers;
    private final List<String[]> rows = new ArrayList<>();

    public ConsoleTable(String... headers) {
        this.headers = headers;
    }

    public ConsoleTable addRow(String... cells) {
        if (cells.length != headers.length) {
            throw new IllegalArgumentException("列数不匹配：期望 " + headers.length + "，实际 " + cells.length);
        }
        rows.add(cells);
        return this;
    }

    public String render() {
        int[] widths = new int[headers.length];
        for (int i = 0; i < headers.length; i++) {
            widths[i] = displayWidth(headers[i]);
        }
        for (String[] row : rows) {
            for (int i = 0; i < row.length; i++) {
                widths[i] = Math.max(widths[i], displayWidth(row[i]));
            }
        }

        StringBuilder builder = new StringBuilder();
        appendLine(builder, headers, widths);
        int total = 0;
        for (int width : widths) {
            total += width + 3;
        }
        builder.append("-".repeat(Math.max(10, total))).append(System.lineSeparator());
        for (String[] row : rows) {
            appendLine(builder, row, widths);
        }
        return builder.toString();
    }

    private static void appendLine(StringBuilder builder, String[] cells, int[] widths) {
        for (int i = 0; i < cells.length; i++) {
            builder.append(cells[i]);
            builder.append(" ".repeat(Math.max(1, widths[i] - displayWidth(cells[i]) + 2)));
        }
        builder.append(System.lineSeparator());
    }

    /** 中日韩字符、全角符号按 2 列计算，其余按 1 列。 */
    static int displayWidth(String text) {
        if (text == null) {
            return 0;
        }
        int width = 0;
        for (int i = 0; i < text.length(); ) {
            int codePoint = text.codePointAt(i);
            width += isWide(codePoint) ? 2 : 1;
            i += Character.charCount(codePoint);
        }
        return width;
    }

    private static boolean isWide(int codePoint) {
        return (codePoint >= 0x1100 && codePoint <= 0x115F)     // 韩文字母
                || (codePoint >= 0x2E80 && codePoint <= 0xA4CF) // CJK 部首、汉字、日文假名
                || (codePoint >= 0xAC00 && codePoint <= 0xD7A3) // 韩文音节
                || (codePoint >= 0xF900 && codePoint <= 0xFAFF) // CJK 兼容汉字
                || (codePoint >= 0xFE30 && codePoint <= 0xFE4F) // CJK 兼容形式
                || (codePoint >= 0xFF00 && codePoint <= 0xFF60) // 全角 ASCII
                || (codePoint >= 0xFFE0 && codePoint <= 0xFFE6); // 全角符号
    }
}
