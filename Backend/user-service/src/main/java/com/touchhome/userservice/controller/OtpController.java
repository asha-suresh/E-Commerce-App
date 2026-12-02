package com.touchhome.userservice.controller;

import com.touchhome.userservice.dto.RequestEmail;
import com.touchhome.userservice.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/otp")
public class OtpController {

    @Autowired
    private OtpService otpSevice;

    // 1. GENERATE OTP
    @PostMapping("/generate")
    public ResponseEntity<Void> generateOtp(@RequestParam String email,@RequestParam String name) {

         otpSevice.generateOtp(email,name);

        return new ResponseEntity<>( HttpStatus.valueOf(200));

    }

    // 2. VERIFY OTP
    @PostMapping("/verify")
    public ResponseEntity<String> verifyOtp(
            @RequestParam String email,
            @RequestParam int otp
    ) {

        boolean result = otpSevice.verifyOtp(email, otp);

        if (result) {
            return ResponseEntity.ok("OTP verified successfully");
        } else {
            return ResponseEntity.badRequest().body("Invalid OTP");
        }
    }
}