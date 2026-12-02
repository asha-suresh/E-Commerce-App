package com.example.ProductTouchHome.service;

import com.example.ProductTouchHome.dto.ProductDto;
import com.example.ProductTouchHome.entity.Product;
import org.springframework.data.domain.Page;

import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.UUID;

public interface ProductService {
    Product addProduct(List<MultipartFile> images,ProductDto product);
    Product getAProduct(UUID productID);
    Page<Product> listAllProduct(Pageable pageable);
    void removeProduct(UUID productID);
    Product updateProduct(List<MultipartFile> images,ProductDto product);
    List<String> getAllCategories();

    ProductDto getproductInfo(UUID productID);
    Map<UUID,ProductDto> getProductList(List<UUID> productIds);
}
