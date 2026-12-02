package com.example.paymentservice.controller;

import com.example.paymentservice.dto.StripeResponse;
import com.example.paymentservice.service.CheckoutService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/payment-service/")
public class PaymentController {

    @Autowired
    private CheckoutService checkoutService;

    @PostMapping("/checkout")
    public StripeResponse checkout(@RequestParam UUID userId){
        return checkoutService.checkout(userId);
    }

}
