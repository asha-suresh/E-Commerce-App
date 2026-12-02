package com.example.paymentservice.dto;

import lombok.Builder;
import org.springframework.http.ResponseEntity;

@Builder
public class StripeResponse {
    private String sessionUrl;
    private String message;
    private String sessionId;
    private String status;




    public String getSessionUrl() {
        return sessionUrl;
    }

    public void setSessionUrl(String sessionUrl) {
        this.sessionUrl = sessionUrl;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public StripeResponse() {
    }

    public StripeResponse(String sessionUrl, String message, String sessionId, String status) {
        this.sessionUrl = sessionUrl;
        this.message = message;
        this.sessionId = sessionId;
        this.status = status;
    }
}
