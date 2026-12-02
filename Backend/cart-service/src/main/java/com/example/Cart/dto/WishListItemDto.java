package com.example.Cart.dto;

import java.util.UUID;

public class WishListItemDto {
    private UUID productId;
    private String productImage;
    private String productName;
    private Long quantity;
    private Double price;

    public WishListItemDto() {
    }

    public WishListItemDto(UUID productId, String productImage, String productName, Double price, Long quantity) {
        this.productId = productId;
        this.productImage = productImage;
        this.productName = productName;
        this.price = price;
        this.quantity = quantity;
    }

    public UUID getProductId() {
        return productId;
    }

    public void setProductId(UUID productId) {
        this.productId = productId;
    }

    public String getProductImage() {
        return productImage;
    }

    public void setProductImage(String productImage) {
        this.productImage = productImage;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }
}
