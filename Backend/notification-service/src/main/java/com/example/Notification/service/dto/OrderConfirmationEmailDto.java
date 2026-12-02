package com.example.Notification.service.dto;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.UUID;

public class OrderConfirmationEmailDto {
    private UUID orderId;
    private String name;
    private String email;
    private LocalDateTime time;
    private Date orderdDate;


    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public UUID getOrderId() {
        return orderId;
    }

    public void setOrderId(UUID orderId) {
        this.orderId = orderId;
    }

    public LocalDateTime getTime() {
        return time;
    }

    public void setTime(LocalDateTime time) {
        this.time = time;
    }

    public Date getOrderdDate() {
        return orderdDate;
    }

    public void setOrderdDate(Date orderdDate) {
        this.orderdDate = orderdDate;
    }
}
