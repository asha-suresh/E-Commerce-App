package com.example.Notification.service.consumer;

import com.example.Notification.service.dto.OrderConfirmationEmailDto;
import com.example.Notification.service.dto.RequestEmail;
import com.example.Notification.service.event.PaymentSuccessEvent;
import com.example.Notification.service.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;

@Service
public class PaymentSuccessConsumer {

    @Autowired
    EmailService emailService;

    @Autowired
    RestTemplate restTemplate;


    @KafkaListener(
            topics = "payment-success",
            groupId = "cart-service-group"
    )
    public void consumePaymentSuccess(PaymentSuccessEvent event) {
        System.out.println("Payment received for order: " + event.getOrderId());
        RequestEmail requestEmail=restTemplate.getForObject("http://localhost:8087/user/email/request?userId={userId}",RequestEmail.class,event.getUserId());
        OrderConfirmationEmailDto orderConfirmationEmailDto=new OrderConfirmationEmailDto();
        orderConfirmationEmailDto.setEmail(requestEmail.getEmail());
        orderConfirmationEmailDto.setOrderId(event.getOrderId());
        orderConfirmationEmailDto.setName(requestEmail.getName());
        orderConfirmationEmailDto.setTime(LocalDateTime.now());
        emailService.sendOrderConfirmationEmail(orderConfirmationEmailDto);

    }
}
