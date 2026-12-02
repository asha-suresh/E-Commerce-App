package com.example.OrderService.controller;

import com.example.OrderService.entity.Order;
import com.example.OrderService.enums.OrderStatus;
import com.example.OrderService.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController("/api/order")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @PostMapping("/create")
    public Order createOrder(@RequestParam UUID userid){
        return orderService.createOrder(userid);
    }
    @GetMapping("/list")
    public List<Order> viewAllOrders(UUID userId){
        return orderService.viewAllOrders(userId);

    }
    @PostMapping("/status_update")
    public void updateStatus(@RequestParam UUID orderId, @RequestParam OrderStatus status) {
        orderService.updateOrderStatus(orderId,status);
    }
    @GetMapping("/view/order")
    public Order viewOrderById(UUID orderId){
        return orderService.viewOrderById(orderId);
    }
}
