package com.example.Cart.dto;

import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class PaymentSuccessEventTest {

    private PaymentSuccessEvent uut;

    @Test
    void getOrderId() {
        UUID orderId = UUID.randomUUID();
        uut = new PaymentSuccessEvent();

        uut.setOrderId(orderId);

        assertEquals(orderId, uut.getOrderId());
    }

    @Test
    void getUserId() {

        UUID userId = UUID.randomUUID();
        uut = new PaymentSuccessEvent();

        uut.setUserId(userId);

        assertEquals(userId, uut.getUserId());
    }

    @Test
    void getAmount() {

        Double amount = 100.0;
        uut = new PaymentSuccessEvent();
        uut.setAmount(amount);

        assertEquals(amount, uut.getAmount());

    }
     @Test
     void getPaymentStatus(){
         String status= "SUCCESS";
         uut=new PaymentSuccessEvent();

         uut.setPaymentStatus(status);

         assertEquals(status,uut.getPaymentStatus());
     }

     @Test
    void createPaymentStatus(){
         UUID orderId = UUID.randomUUID();
         UUID userId = UUID.randomUUID();
         Double amount = 100.0;
         String status= "SUCCESS";

         uut=new PaymentSuccessEvent(orderId,userId,amount,status);

         assertEquals(orderId,uut.getOrderId());
         assertEquals(userId, uut.getUserId());
         assertEquals(status,uut.getPaymentStatus());
         assertEquals(amount, uut.getAmount());


     }


}