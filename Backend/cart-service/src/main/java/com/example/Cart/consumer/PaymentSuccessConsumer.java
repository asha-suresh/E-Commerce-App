package com.example.Cart.consumer;


import com.example.Cart.dto.PaymentSuccessEvent;
import com.example.Cart.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class PaymentSuccessConsumer {
    @Autowired
    private CartService cartService;

    @KafkaListener(
            topics = "payment_success",
            groupId = "order-service-group"
    )
    public void consumePaymentSuccess(PaymentSuccessEvent event) {
        System.out.println("Payment received for order: " + event.getOrderId());
        cartService.clearCart(event.getUserId());

    }
}
