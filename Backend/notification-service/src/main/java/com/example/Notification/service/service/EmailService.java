package com.example.Notification.service.service;

import com.example.Notification.service.dto.OrderConfirmationEmailDto;
import com.example.Notification.service.dto.RequestEmail;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;


    public void sendEmail(RequestEmail request){

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(request.getEmail());
        message.setSubject("hi "+ request.getName());
        message.setSubject("Your otp code");
        message.setText( "Your OTP is: " + request.getOtp()+
                "\n\nValid for 5 minutes.");
        message.setFrom("noreply@ecommerce.com");

        mailSender.send(message);
    }

    public void sendOrderConfirmationEmail(OrderConfirmationEmailDto order){

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(order.getEmail());
        message.setSubject("hi "+ order.getName());
        message.setSubject("Your order has been confirmed , your orderId is #"+order.getOrderId());
        message.setSentDate(order.getOrderdDate());
        message.setFrom("noreply@ecommerce.com");

        mailSender.send(message);
    }

    public void sendWelcomeMail(){

    }






}
