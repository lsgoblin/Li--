package com.example.shopping.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * 性能监控切面：统计每个 service 方法的执行耗时，超过阈值给出慢调用告警。
 */
@Aspect
@Component
public class PerformanceAspect {

    private static final Logger log = LoggerFactory.getLogger(PerformanceAspect.class);

    /** 超过 50ms 视为慢调用 */
    private static final long SLOW_THRESHOLD_MS = 50;

    @Around("execution(* com.example.shopping.service..*.*(..))")
    public Object measure(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.nanoTime();
        try {
            return joinPoint.proceed();
        } finally {
            long costMs = (System.nanoTime() - start) / 1_000_000;
            String message = "[PERF] " + joinPoint.getSignature().toShortString() + " took " + costMs + " ms";
            if (costMs > SLOW_THRESHOLD_MS) {
                log.warn(message + " (slow call)");
            } else {
                log.info(message);
            }
        }
    }
}
