package com.example.paymentservice.dto;

public enum OrderStatus {
    PENDING,          // Order has been created but payment is not completed

    PAYMENT_PENDING,  // Waiting for payment

    PAID,             // Payment completed successfully

    PROCESSING,       // Order is being prepared

    SHIPPED,          // Order has been shipped

    OUT_FOR_DELIVERY, // Delivery partner is delivering the order

    DELIVERED,        // Customer received the order

    CANCELLED,        // Order cancelled

    REFUNDED,         // Money refunded to customer

    FAILED
}
