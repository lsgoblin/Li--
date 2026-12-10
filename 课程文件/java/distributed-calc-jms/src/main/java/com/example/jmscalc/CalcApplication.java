package com.example.jmscalc;

import com.example.jmscalc.broker.EmbeddedBroker;
import com.example.jmscalc.cli.ConsoleTable;
import com.example.jmscalc.cli.TaskParser;
import com.example.jmscalc.client.CalcClient;
import com.example.jmscalc.demo.Demo;
import com.example.jmscalc.messaging.JmsConfig;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.server.CalcServer;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CountDownLatch;

/**
 * 命令行入口。
 *
 * <pre>
 * java -jar jms-calc.jar demo                      # 一键演示：内嵌 Broker + 2 服务端 + 客户端
 * java -jar jms-calc.jar broker --port 61616       # 只启动 Broker
 * java -jar jms-calc.jar server --url tcp://...    # 启动计算服务端（可多开）
 * java -jar jms-calc.jar client --tasks "12+3,1/0" # 发送任务并等待结果
 * </pre>
 */
public final class CalcApplication {

    private static final String DEFAULT_TASKS =
            "12+3, 7-10, 6*7, 10/4, 1/0, 2.5*4, 9/2, 100-1, 3.14+2.86, 8/3";

    private CalcApplication() {
    }

    public static void main(String[] args) {
        if (args.length == 0) {
            printUsage();
            return;
        }
        String command = args[0];
        try {
            Map<String, String> options = parseOptions(args, 1);
            switch (command) {
                case "demo" -> runDemo(options);
                case "broker" -> runBroker(options);
                case "server" -> runServer(options);
                case "client" -> runClient(options);
                case "help", "-h", "--help" -> printUsage();
                default -> {
                    System.err.println("未知命令: " + command);
                    printUsage();
                    System.exit(2);
                }
            }
        } catch (IllegalArgumentException e) {
            System.err.println("参数错误: " + e.getMessage());
            System.exit(2);
        } catch (Exception e) {
            System.err.println("运行失败: " + e.getMessage());
            e.printStackTrace();
            System.exit(1);
        }
    }

    private static void runDemo(Map<String, String> options) throws Exception {
        List<CalculationTask> tasks = tasksFrom(options);
        Demo.run(tasks);
    }

    private static void runBroker(Map<String, String> options) throws Exception {
        int port = intOption(options, "port", JmsConfig.DEFAULT_BROKER_PORT);
        String host = options.getOrDefault("host", "127.0.0.1");
        boolean persistent = flag(options, "persistent");

        EmbeddedBroker broker = EmbeddedBroker.start(host, port, persistent);
        System.out.println("[broker] 已启动: " + broker.url());
        System.out.println("[broker] 按 Ctrl+C 停止");

        CountDownLatch never = new CountDownLatch(1);
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            System.out.println();
            System.out.println("[broker] 正在停止……");
            broker.close();
        }));
        never.await();
    }

    private static void runServer(Map<String, String> options) throws Exception {
        String url = options.getOrDefault("url", JmsConfig.DEFAULT_BROKER_URL);
        String name = options.getOrDefault("name",
                "server-" + ProcessHandle.current().pid());
        int consumers = intOption(options, "consumers", 1);

        CalcServer server = new CalcServer(name, url, consumers);
        server.start();
        System.out.println("[server] 按 Ctrl+C 停止");

        CountDownLatch never = new CountDownLatch(1);
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            System.out.println();
            server.close();
        }));
        never.await();
    }

    private static void runClient(Map<String, String> options) throws Exception {
        String url = options.getOrDefault("url", JmsConfig.DEFAULT_BROKER_URL);
        List<CalculationTask> tasks = tasksFrom(options);
        boolean wait = !flag(options, "no-wait");
        int timeoutSeconds = intOption(options, "timeout", JmsConfig.DEFAULT_TIMEOUT_SECONDS);

        try (CalcClient client = new CalcClient(url)) {
            client.connect();
            System.out.printf("[client] 已连接 %s，队列 %s%n", url, JmsConfig.TASK_QUEUE);
            if (!wait) {
                client.sendOnly(tasks);
                System.out.printf("[client] 已发送 %d 个任务（不等待结果，结果请看服务端控制台）%n",
                        tasks.size());
                return;
            }

            List<CalculationResult> results =
                    client.sendAndWait(tasks, Duration.ofSeconds(timeoutSeconds));
            ConsoleTable table = new ConsoleTable("任务", "结果", "处理节点", "耗时(ms)");
            long ok = 0;
            for (CalculationResult result : results) {
                if (result.isOk()) {
                    ok++;
                }
                table.addRow(result.expression(), result.displayValue(),
                        result.serverId(), String.valueOf(result.elapsedMillis()));
            }
            System.out.println();
            System.out.print(table.render());
            System.out.printf("汇总：共 %d 个任务，成功 %d 个，失败 %d 个%n",
                    results.size(), ok, results.size() - ok);
        }
    }

    private static List<CalculationTask> tasksFrom(Map<String, String> options) {
        if (options.containsKey("tasks")) {
            return TaskParser.parseAll(options.get("tasks"));
        }
        if (options.containsKey("count")) {
            return TaskParser.random(intOption(options, "count", 10));
        }
        return TaskParser.parseAll(DEFAULT_TASKS);
    }

    private static Map<String, String> parseOptions(String[] args, int from) {
        Map<String, String> options = new LinkedHashMap<>();
        for (int i = from; i < args.length; i++) {
            String arg = args[i];
            if (!arg.startsWith("--")) {
                throw new IllegalArgumentException("多余的参数: " + arg);
            }
            String key = arg.substring(2);
            int equals = key.indexOf('=');
            if (equals >= 0) {
                options.put(key.substring(0, equals), key.substring(equals + 1));
            } else if (i + 1 < args.length && !args[i + 1].startsWith("--")) {
                options.put(key, args[++i]);
            } else {
                options.put(key, "true");
            }
        }
        return options;
    }

    private static boolean flag(Map<String, String> options, String key) {
        return options.containsKey(key) && !"false".equalsIgnoreCase(options.get(key));
    }

    private static int intOption(Map<String, String> options, String key, int defaultValue) {
        String value = options.get(key);
        if (value == null || value.isBlank()) {
            return defaultValue;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("--" + key + " 需要整数，实际是: " + value);
        }
    }

    private static void printUsage() {
        System.out.println("""
                分布式计算系统（JMS + ActiveMQ）—— Lec-9 课后练习

                用法:
                  java -jar jms-calc.jar demo    [--tasks "12+3,1/0"] [--count N]
                  java -jar jms-calc.jar broker  [--port 61616] [--host 127.0.0.1] [--persistent]
                  java -jar jms-calc.jar server  [--url tcp://127.0.0.1:61616] [--name server-1] [--consumers 2]
                  java -jar jms-calc.jar client  [--url tcp://127.0.0.1:61616] [--tasks "12+3,1/0"]
                                                 [--count N] [--no-wait] [--timeout 10]

                示例:
                  # 一键演示（内嵌 Broker，无需安装 ActiveMQ）
                  java -jar jms-calc.jar demo

                  # 连接独立安装的 ActiveMQ：先起 Broker，再开两个服务端，最后发任务
                  java -jar jms-calc.jar broker --port 61616
                  java -jar jms-calc.jar server --name server-1
                  java -jar jms-calc.jar server --name server-2
                  java -jar jms-calc.jar client --tasks "12+3,7-10,6*7,10/4,1/0"
                """);
    }
}
