package com.example.paymentservice.event;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class PaymentEventProducer {

    @Autowired
    private KafkaTemplate<String, Object> kafkaTemplate;

    public void sendPaymentSuccessEvent(PaymentSuccessEvent event) {

        kafkaTemplate.send(
                "payment-success",
                event
        );
    }
}
