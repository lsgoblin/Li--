package com.example.shopping.controller;

import com.example.shopping.aspect.AuthorizationAspect;
import com.example.shopping.entity.Product;
import com.example.shopping.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    //@GetMapping
    public List<Product> search(@RequestParam String keyword,
                                @RequestHeader(value = "X-User", defaultValue = "alice") String user) {
        AuthorizationAspect.login(user);
        try {
            return productService.search(keyword);
        } finally {
            AuthorizationAspect.logout();
        }
    }
}
