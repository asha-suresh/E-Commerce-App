package com.example.Cart.dto;

import java.util.UUID;


public class PaymentSuccessEvent {
     UUID orderId;

    private UUID userId;

    private Double amount;

    private String paymentStatus;


    public UUID getOrderId() {
        return orderId;
    }

    public void setOrderId(UUID orderId) {
        this.orderId = orderId;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public PaymentSuccessEvent(UUID orderId, UUID userId, Double amount, String paymentStatus) {
        this.orderId = orderId;
        this.userId = userId;
        this.amount = amount;
        this.paymentStatus = paymentStatus;
    }

    public PaymentSuccessEvent() {
    }
}
