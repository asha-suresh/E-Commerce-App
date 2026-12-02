package com.example.OrderService.dto;

import java.util.UUID;

public class ProductReqest {
    private String productName;
    private Long quantity;
    private double price;
    private String currency;
    private UUID orderId;


    public UUID getOrderId() {
        return orderId;
    }

    public void setOrderId(UUID orderId) {
        this.orderId = orderId;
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

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public ProductReqest() {
    }

    public ProductReqest(String productName, Long quantity, double price, String currency) {
        this.productName = productName;
        this.quantity = quantity;
        this.price = price;
        this.currency = currency;
    }
}
