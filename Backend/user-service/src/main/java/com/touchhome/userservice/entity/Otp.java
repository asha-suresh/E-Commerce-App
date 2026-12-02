package com.touchhome.userservice.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Table
@Entity
public class Otp {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID otpId;

    private int otp;
    private String email;
    private LocalDateTime expiryTime;
    private boolean verify;

    public Otp(int otp, String email, LocalDateTime expiryTime, boolean verify) {
        this.otp = otp;
        this.email = email;
        this.expiryTime = expiryTime;
        this.verify = verify;
    }

    public Otp() {
    }

    public int getOtp() {
        return otp;
    }

    public void setOtp(int otp) {
        this.otp = otp;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public LocalDateTime getExpiryTime() {
        return expiryTime;
    }

    public void setExpiryTime(LocalDateTime expiryTime) {
        this.expiryTime = expiryTime;
    }

    public boolean isVerify() {
        return verify;
    }

    public void setVerify(boolean verify) {
        this.verify = verify;
    }
}
