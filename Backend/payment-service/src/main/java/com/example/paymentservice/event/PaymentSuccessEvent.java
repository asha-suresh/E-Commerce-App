package com.example.paymentservice.event;

import lombok.Data;

import java.util.UUID;

@Data
public class PaymentSuccessEvent {
    private UUID orderId;

    private UUID userId;

    private Double amount;

    private String paymentStatus;

    public PaymentSuccessEvent(UUID orderId, UUID userId, Double amount,String paymentStatus) {
        this.orderId = orderId;
        this.paymentStatus = paymentStatus;
        this.amount = amount;
        this.userId = userId;
    }

    public PaymentSuccessEvent() {
    }
}
