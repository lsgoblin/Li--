package com.example.shopping.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

import java.util.Set;

/**
 * 授权切面：任何 service 方法被调用前，先检查当前用户是否有权限。
 * 当前用户放在 ThreadLocal 里，Web 请求由 Controller 设置，演示代码直接设置。
 */
@Aspect
@Component
public class AuthorizationAspect {

    private static final Set<String> ALLOWED_USERS = Set.of("alice", "admin");

    private static final ThreadLocal<String> CURRENT_USER = new ThreadLocal<>();

    public static void login(String user) {
        CURRENT_USER.set(user);
    }

    public static void logout() {
        CURRENT_USER.remove();
    }

    @Before("execution(* com.example.shopping.service..*.*(..))")
    public void checkPermission(JoinPoint joinPoint) {
        String user = CURRENT_USER.get();
        if (user == null || !ALLOWED_USERS.contains(user)) {
            throw new SecurityException("Permission denied: user '" + user + "' cannot call "
                    + joinPoint.getSignature().getName());
        }
    }
}
