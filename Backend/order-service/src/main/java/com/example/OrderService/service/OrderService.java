package com.example.OrderService.service;

import com.example.OrderService.dto.CreateOrderRequest;
import com.example.OrderService.entity.Order;
import com.example.OrderService.entity.OrderItem;
import com.example.OrderService.entity.ReturnOrder;
import com.example.OrderService.enums.OrderStatus;

import java.util.List;
import java.util.UUID;

public interface OrderService {
    Order createOrder(UUID userId);
    List<Order> viewAllOrders(UUID userId);
    Order viewOrderById(UUID orderId);
    void updateOrderStatus(UUID orderId,OrderStatus status);
    Order cancelOrder(UUID orderId);
    OrderItem cancelItem(UUID orderItemId);
    ReturnOrder createReturnRequest(UUID orderItemId);
    void updateReturnStatus(UUID returnId,OrderStatus orderStatus);


}
