package com.example.shopping.service;

import com.example.shopping.entity.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * 商品服务：纯业务逻辑，日志 / 权限 / 校验全部由切面完成，这里一行都不写。
 */
@Service
public class ProductService {

    private final Map<Long, Product> products = new LinkedHashMap<>();

    public ProductService() {
        products.put(1L, new Product(1L, "Mechanical Keyboard", 399.00));
        products.put(2L, new Product(2L, "Wireless Mouse", 129.00));
        products.put(3L, new Product(3L, "27-inch Monitor", 1499.00));
    }

    /** 按名称关键字做不区分大小写的模糊搜索 */
    public List<Product> search(String keyword) {
        List<Product> result = new ArrayList<>();
        for (Product product : products.values()) {
            if (product.getName().toLowerCase().contains(keyword.toLowerCase())) {
                result.add(product);
            }
        }
        return result;
    }

    public boolean exists(Long id) {
        return products.containsKey(id);
    }

    public Product findById(Long id) {
        return products.get(id);
    }
}
