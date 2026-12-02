package com.touchhome.userservice.controller;

import com.touchhome.userservice.dto.*;
import com.touchhome.userservice.service.AuthServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthServiceImpl authService;

    @PostMapping("/register")
    public String registerUser(@RequestBody RegisterRequestDTO requestDTO){
        return authService.registerUser(requestDTO);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody LoginRequestDTO loginRequestDTO){
        System.out.println("LOGIN CONTROLLER HIT");

        AuthResponseDTO response = authService.login(loginRequestDTO);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/forget/{email}")
    public void forgetPassword(@PathVariable String email){
       authService.forgetPassword(email);
    }


    @PostMapping("/otp")
    public ResponseEntity<String> otpRequest(@RequestBody VerifyOtpRequestDTO otpRequestDTO){
        String responsebody = authService.otpRequest(otpRequestDTO);
        return  new ResponseEntity<>(responsebody, HttpStatus.valueOf(200));

    }
   @PutMapping("/reset/{email}/{otp}")
    public ResponseEntity<Void> passwordReset(@RequestBody ResetPasswordDto resetPasswordDto){
        authService.passwordReset(resetPasswordDto);
        return new ResponseEntity<>(HttpStatus.valueOf(200));
   }


}
