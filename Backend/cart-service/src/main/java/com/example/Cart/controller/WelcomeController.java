package com.example.Cart.controller;

import com.example.Cart.service.WelcomeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/api/test")
public class WelcomeController {

    @Autowired
    WelcomeService welcomeService;

    @GetMapping("/call")
    public String getNameFromProdService() {
//        return welcomeService.getMyname();
        return "asha suresh";

    }


}
