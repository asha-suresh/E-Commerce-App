package com.example.ProductTouchHome.actuator;


import org.springframework.boot.actuate.endpoint.annotation.Endpoint;
import org.springframework.boot.actuate.endpoint.annotation.ReadOperation;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
@Endpoint(id = "custom")
public class CustomActuator {
    @ReadOperation
    public Map<String, Object> getStatus() {
        return Map.of(
                "application", "product service",
                "status", "UP",
                "message", "Actuator is working"
        );
    }
}
