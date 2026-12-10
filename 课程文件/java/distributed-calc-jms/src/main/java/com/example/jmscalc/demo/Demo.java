package com.example.jmscalc.demo;

import com.example.jmscalc.broker.EmbeddedBroker;
import com.example.jmscalc.cli.ConsoleTable;
import com.example.jmscalc.client.CalcClient;
import com.example.jmscalc.model.CalculationResult;
import com.example.jmscalc.model.CalculationTask;
import com.example.jmscalc.server.CalcServer;

import java.time.Duration;
import java.util.List;

/**
 * 一条命令跑通整条链路：内嵌 Broker + 两个服务端 + 一个客户端。
 *
 * <p>演示目标：</p>
 * <ol>
 *   <li>客户端只认识队列，不认识具体是哪台服务器；</li>
 *   <li>两个服务端竞争消费同一个队列，任务被分摊；</li>
 *   <li>服务端在控制台打印结果，同时把结果回执给客户端；</li>
 *   <li>除以 0 这类业务错误不会让服务端崩溃，而是变成一条 ERROR 结果。</li>
 * </ol>
 */
public final class Demo {

    private Demo() {
    }

    public static void run(List<CalculationTask> tasks) throws Exception {
        System.out.println("=== Lec-9 练习：基于 JMS 的分布式计算系统 ===");
        System.out.println();

        try (EmbeddedBroker broker = EmbeddedBroker.start("127.0.0.1", 0, false)) {
            System.out.println("[demo] Broker 已启动: " + broker.url());
            System.out.println("[demo] 队列: CALC.TASK.QUEUE（点对点模型）");
            System.out.println();

            CalcServer server1 = new CalcServer("server-1", broker.url(), 1);
            CalcServer server2 = new CalcServer("server-2", broker.url(), 1);
            server1.start();
            server2.start();
            System.out.println();

            try (CalcClient client = new CalcClient(broker.url())) {
                client.connect();
                System.out.printf("[client] 发送 %d 个任务，等待结果……%n%n", tasks.size());

                long startedAt = System.currentTimeMillis();
                List<CalculationResult> results = client.sendAndWait(tasks, Duration.ofSeconds(15));
                long elapsedMillis = System.currentTimeMillis() - startedAt;

                printSummary(results, elapsedMillis, server1, server2);
            } finally {
                server1.close();
                server2.close();
            }
        }
        System.out.println();
        System.out.println("[demo] 演示结束：Broker、服务端、客户端均已关闭。");
    }

    private static void printSummary(List<CalculationResult> results, long elapsedMillis,
                                     CalcServer server1, CalcServer server2) {
        ConsoleTable table = new ConsoleTable("任务", "结果", "处理节点", "耗时(ms)");
        long ok = 0;
        for (CalculationResult result : results) {
            if (result.isOk()) {
                ok++;
            }
            table.addRow(result.expression(), result.displayValue(),
                    result.serverId(), String.valueOf(result.elapsedMillis()));
        }
        System.out.println("---- 客户端收到的结果 ----");
        System.out.print(table.render());

        long total = results.size();
        long failed = total - ok;
        System.out.printf("%n汇总：共 %d 个任务，成功 %d 个，失败 %d 个，端到端耗时 %d ms%n",
                total, ok, failed, elapsedMillis);
        System.out.printf("负载分布：%s 处理 %d 个，%s 处理 %d 个%n",
                server1.name(), server1.processedCount(),
                server2.name(), server2.processedCount());
    }
}
