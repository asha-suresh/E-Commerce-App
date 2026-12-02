package com.example.Notification.service.consumer;


import org.springframework.kafka.annotation.KafkaListener;

import java.util.UUID;

public class RegisterationSuccessConsumer {

    @KafkaListener(
            topics = "user_event",
            groupId = "cart-service-group"
    )
    public void consumeUserEventSuccess(UUID userId){

    }


}
