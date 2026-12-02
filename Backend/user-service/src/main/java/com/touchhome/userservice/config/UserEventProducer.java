package com.touchhome.userservice.config;

import com.ecom.commons.events.UserRegisterEvent;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class UserEventProducer {
    @Autowired
    private KafkaTemplate<String, UserRegisterEvent> kafkaTemplate;

    public void sendUserSuccessEvent(UserRegisterEvent event) {
        kafkaTemplate.send("user_event",event);
    }
}
