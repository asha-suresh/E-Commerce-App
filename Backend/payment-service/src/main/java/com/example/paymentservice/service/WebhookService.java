package com.example.paymentservice.service;

import com.example.paymentservice.entity.Payment;
import com.example.paymentservice.entity.PaymentStatus;
import com.example.paymentservice.event.PaymentEventProducer;
import com.example.paymentservice.event.PaymentSuccessEvent;
import com.example.paymentservice.repository.PaymentRepository;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.model.Event;
import com.stripe.model.EventDataObjectDeserializer;
import com.stripe.model.StripeObject;
import com.stripe.model.checkout.Session;
import com.stripe.net.Webhook;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WebhookService {

    @Value("${stripe.webhook.secret}")
    private String endpointSecret;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private PaymentEventProducer paymentEventProducer;

    @Autowired
    private RestTemplate restTemplate;

    public void handleWebhook(String payload, String signature) {
        Event event;
        try {
            event = Webhook.constructEvent(
                    payload,
                    signature,
                    endpointSecret);
        } catch (SignatureVerificationException e) {
            throw new RuntimeException("Invalid Stripe Signature");
        }
        switch (event.getType()) {
            case "checkout.session.completed":
                handleCheckoutCompleted(event);
                break;
            case "payment_intent.payment_failed":
                handlePaymentFailed(event);
                break;
            default:
                System.out.println(event.getType());
        }

    }

    private void handleCheckoutCompleted(Event event) {
        EventDataObjectDeserializer deserializer = event.getDataObjectDeserializer();
        StripeObject stripeObject = deserializer.getObject().orElse(null);
        Session session = (Session) stripeObject;
        String sessionId = session.getId();
        Map<String, String> metaData = session.getMetadata();

        Payment payment = paymentRepository
                .findByStripeSessionId(sessionId)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));

        if (payment.getStatus() == PaymentStatus.SUCCESS) {
            return;
        }

        payment.setStatus(PaymentStatus.SUCCESS);
        paymentRepository.save(payment);

        PaymentSuccessEvent paymentSuccessEvent =
                new PaymentSuccessEvent(
                        payment.getOrderId(),
                        payment.getUserId(),
                        payment.getAmount(),
                        "SUCCESS"

                );
        paymentEventProducer.sendPaymentSuccessEvent(paymentSuccessEvent);


        processSuccessfulPayment(payment.getOrderId());
    }

    private void handlePaymentFailed(Event event) {
        System.out.println("Payment Failed");
    }

    public void processSuccessfulPayment(UUID orderId){
        restTemplate.postForObject("http://localhost:8087/api/order/status_update?orderId="+orderId,null, Void.class);
    }

}