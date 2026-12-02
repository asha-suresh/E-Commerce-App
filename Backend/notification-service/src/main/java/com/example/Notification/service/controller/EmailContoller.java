package com.example.Notification.service.controller;

import com.example.Notification.service.dto.OrderConfirmationEmailDto;
import com.example.Notification.service.dto.RequestEmail;
import com.example.Notification.service.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
public class EmailContoller {
    @Autowired
    private EmailService emailService;

    @PostMapping("/send")
    public ResponseEntity<Void> sendEmail(@RequestBody RequestEmail request){
        emailService.sendEmail(request);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @PostMapping("/send/order_confirmation")
    public ResponseEntity<Void> sendorderEmail(@RequestBody OrderConfirmationEmailDto orderConfirmation){
        emailService.sendOrderConfirmationEmail(orderConfirmation);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
