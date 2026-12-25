package com.example.shopping.aspect;

import com.example.shopping.entity.Order;
import com.example.shopping.service.ProductService;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

/**
 * 输入校验切面：业务方法执行前检查参数是否满足基本要求。
 */
@Aspect
@Component
public class ValidationAspect {

    private final ProductService productService;

    public ValidationAspect(ProductService productService) {
        this.productService = productService;
    }

    @Before("execution(* com.example.shopping.service.ProductService.search(..)) && args(keyword)")
    public void validateSearch(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            throw new IllegalArgumentException("Invalid input: search keyword must not be blank");
        }
    }

    @Before("execution(* com.example.shopping.service.OrderService.placeOrder(..)) && args(order)")
    public void validateOrder(Order order) {
        if (order == null || order.getProductId() == null) {
            throw new IllegalArgumentException("Invalid input: productId is required");
        }
        if (order.getQuantity() <= 0) {
            throw new IllegalArgumentException("Invalid input: quantity must be greater than 0");
        }
        if (!productService.exists(order.getProductId())) {
            throw new IllegalArgumentException("Invalid input: product "
                    + order.getProductId() + " does not exist");
        }
    }
}
