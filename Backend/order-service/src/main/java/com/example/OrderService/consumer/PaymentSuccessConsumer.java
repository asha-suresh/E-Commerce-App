package com.example.OrderService.consumer;

import com.example.OrderService.enums.OrderStatus;
import com.example.OrderService.event.PaymentSuccessEvent;
import com.example.OrderService.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class PaymentSuccessConsumer {

    @Autowired
    private OrderService orderService;

    @KafkaListener(
            topics = "payment-success",
            groupId = "order-service-group"
    )
    public void consumePaymentSuccess(PaymentSuccessEvent event) {
        System.out.println("Payment received for order: " + event.getOrderId());
        orderService.updateOrderStatus(event.getOrderId(), OrderStatus.SUCCESS);
    }
}
