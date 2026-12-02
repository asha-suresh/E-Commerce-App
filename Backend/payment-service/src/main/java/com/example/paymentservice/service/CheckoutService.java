package com.example.paymentservice.service;


import com.example.paymentservice.dto.OrderResponseDto;
import com.example.paymentservice.dto.StripeResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class CheckoutService {

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private StripeService stripeService;


    public StripeResponse checkout(UUID userId){
        OrderResponseDto orderRequest = createOrderRequest(userId);

        OrderResponseDto productRequest = new OrderResponseDto();
        productRequest.setOrderName("order for " + userId);
        productRequest.setPrice(orderRequest.getPrice() * 100);
        productRequest.setCurrency("GBP");
        productRequest.setOrderId(orderRequest.getOrderId());
        return stripeService.checkoutProduct(productRequest);
    }

    public OrderResponseDto createOrderRequest(UUID userId) {
        return restTemplate.postForObject("http://localhost:8087/api/order/create?userId={userId}", userId, OrderResponseDto.class);
    }


}
