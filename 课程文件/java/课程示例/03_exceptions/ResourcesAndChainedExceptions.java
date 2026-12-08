import java.io.BufferedReader;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * 对应 Lec-3.1 第 6~10 页，补充 try-with-resources：自动关闭资源与异常链。
 * 观察：正常读出 85；非法内容转换为课程异常，原始异常保存在 getCause()。
 * 练习：改为读取不存在的文件，观察 IOException 分支。
 */
public class ResourcesAndChainedExceptions {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("java-score-", ".txt"); // 使用独立临时文件。
        try {
            Files.writeString(file, "85\n", StandardCharsets.UTF_8);
            System.out.println("读取成绩：" + readScore(file));
            Files.writeString(file, "not-a-number\n", StandardCharsets.UTF_8);
            readScore(file);
        } catch (ScoreLoadException e) {
            System.out.println("业务说明：" + e.getMessage());
            System.out.println("原始原因：" + e.getCause().getClass().getSimpleName());
        } finally {
            Files.deleteIfExists(file); // 演示完成后清理自己创建的临时文件。
        }
    }

    static int readScore(Path file) throws ScoreLoadException {
        try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
            // 无论成功还是抛异常，离开 try 时都会关闭 reader。
            String firstLine = reader.readLine();
            if (firstLine == null) {
                throw new NumberFormatException("文件为空");
            }
            return Integer.parseInt(firstLine);
        } catch (IOException | NumberFormatException e) { // 多异常捕获。
            throw new ScoreLoadException("无法从文件读取整数成绩", e); // 保留根因，方便排错。
        }
    }

    static class ScoreLoadException extends Exception {
        private static final long serialVersionUID = 1L;
        ScoreLoadException(String message, Throwable cause) { super(message, cause); }
    }
}
