package com.example.shopping;

import com.example.shopping.aspect.AuthorizationAspect;
import com.example.shopping.entity.Order;
import com.example.shopping.service.OrderService;
import com.example.shopping.service.ProductService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ShoppingApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShoppingApplication.class, args);
    }

    /**
     * 启动后自动跑一遍演示，验证三个切面确实生效：
     * 正常调用、越权调用、非法输入各一次。
     */
    @Bean
    CommandLineRunner demo(ProductService productService, OrderService orderService) {
        return args -> {
            System.out.println("\n========== AOP DEMO START ==========");

            AuthorizationAspect.login("alice");
            try {
                System.out.println("[1] alice searches 'key': " + productService.search("key"));
                System.out.println("[2] alice places order: "
                        + orderService.placeOrder(new Order(null, 2L, 3)));
            } finally {
                AuthorizationAspect.logout();
            }

            AuthorizationAspect.login("guest");
            try {
                orderService.placeOrder(new Order(null, 1L, 1));
            } catch (SecurityException e) {
                System.out.println("[3] guest denied: " + e.getMessage());
            } finally {
                AuthorizationAspect.logout();
            }

            AuthorizationAspect.login("alice");
            try {
                orderService.placeOrder(new Order(null, 1L, 0));
            } catch (IllegalArgumentException e) {
                System.out.println("[4] bad input rejected: " + e.getMessage());
            } finally {
                AuthorizationAspect.logout();
            }

            System.out.println("========== AOP DEMO END ==========\n");
        };
    }
}
