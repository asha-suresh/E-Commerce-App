package com.example.paymentservice.dto;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

import java.util.UUID;

public class OrderResponseDto {

    @Enumerated(EnumType.STRING)
    private OrderStatus orderRequest;
    private double price;
    private UUID orderId;
    private String orderName;
    private String currency;

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public String getOrderName() {
        return orderName;
    }

    public void setOrderName(String orderName) {
        this.orderName = orderName;
    }

    public UUID getOrderId() {
        return orderId;
    }

    public void setOrderId(UUID orderId) {
        this.orderId = orderId;
    }

   public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }


    public OrderStatus getOrderRequest() {
        return orderRequest;
    }

    public void setOrderRequest(OrderStatus orderRequest) {
        this.orderRequest = orderRequest;
    }
}
