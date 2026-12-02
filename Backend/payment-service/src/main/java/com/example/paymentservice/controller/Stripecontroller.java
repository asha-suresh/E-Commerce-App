package com.example.paymentservice.controller;

import com.example.paymentservice.service.StripeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/stripe")
public class Stripecontroller {

    @Autowired
    private StripeService stripeService;





}
