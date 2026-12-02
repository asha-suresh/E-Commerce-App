package com.example.Cart.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class WelcomeService {

    @Autowired
    RestTemplate restTemplate;


    public String getMyname(){

        String url = "http://PRODUCT-SERVICE/api/product/myname";

        Object response = restTemplate.getForObject(url, String.class);

        return "Hi my name is :" + response;
    }
}
