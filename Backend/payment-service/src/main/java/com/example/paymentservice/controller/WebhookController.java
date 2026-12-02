package com.example.paymentservice.controller;

import com.example.paymentservice.service.WebhookService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")
@RequiredArgsConstructor
public class WebhookController {

    @Autowired
    private  WebhookService webhookService;

    @PostMapping("/webhook")
    public ResponseEntity<String> webhook(

            @RequestBody String payload,

            @RequestHeader("Stripe-Signature")
            String signature){

        webhookService.handleWebhook(payload,signature);

        return ResponseEntity.ok("Webhook received");

    }

}