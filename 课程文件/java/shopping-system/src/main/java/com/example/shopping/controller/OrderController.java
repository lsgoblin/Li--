package com.example.shopping.controller;

import com.example.shopping.aspect.AuthorizationAspect;
import com.example.shopping.entity.Order;
import com.example.shopping.service.OrderService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order,
                            @RequestHeader(value = "X-User", defaultValue = "alice") String user) {
        AuthorizationAspect.login(user);
        try {
            return orderService.placeOrder(order);
        } finally {
            AuthorizationAspect.logout();
        }
    }

    @GetMapping
    public List<Order> findAll(@RequestHeader(value = "X-User", defaultValue = "alice") String user) {
        AuthorizationAspect.login(user);
        try {
            return orderService.findAll();
        } finally {
            AuthorizationAspect.logout();
        }
    }
}
