package com.example.ProductTouchHome.repository;

import com.example.ProductTouchHome.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface ProductRepository extends JpaRepository<Product,UUID> {
    @Query("SELECT DISTINCT p.category FROM Product p")
    List<String> getAllCategories();

}
