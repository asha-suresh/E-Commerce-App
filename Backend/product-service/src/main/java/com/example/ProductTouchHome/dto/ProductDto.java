package com.example.ProductTouchHome.dto;

import java.util.UUID;

public class ProductDto {
    private UUID productId;
    private String productName;
    private String productDetails;
    private String productDescription;
    private String category;
    private Double price;
    private Double discountPercentage;


    public ProductDto() {
    }

    public ProductDto(UUID productId, String productDetails, String productName, String productDescription, String category, Double price, Double discountPercentage) {
        this.productId = productId;
        this.productDetails = productDetails;
        this.productName = productName;
        this.productDescription = productDescription;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
    }

    public UUID getProductId() {
        return productId;
    }

    public void setProductId(UUID productId) {
        this.productId = productId;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getProductDescription() {
        return productDescription;
    }

    public void setProductDescription(String productDescription) {
        this.productDescription = productDescription;
    }

    public String getProductDetails() {
        return productDetails;
    }

    public void setProductDetails(String productDetails) {
        this.productDetails = productDetails;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getDiscountPercentage() {
        return discountPercentage;
    }

    public void setDiscountPercentage(Double discountPercentage) {
        this.discountPercentage = discountPercentage;
    }
}
