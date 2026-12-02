package com.example.OrderService.service;

import com.example.OrderService.dto.CartItemsDto;
import com.example.OrderService.dto.OrderConfirmationEmailDto;
import com.example.OrderService.dto.UserDetailsDto;
import com.example.OrderService.entity.Order;
import com.example.OrderService.entity.OrderItem;
import com.example.OrderService.entity.ReturnOrder;
import com.example.OrderService.enums.OrderStatus;
import com.example.OrderService.repository.OrderItemRepository;
import com.example.OrderService.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;


import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class OrderServiceImpl implements OrderService{

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Override
    public Order createOrder(UUID userId) {
        Order order= new Order();
        order.setUserId(userId);
        order.setCreatedAt(LocalDateTime.now());

        List<OrderItem>orderItemList=new ArrayList<>();
       List<CartItemsDto>cartItemsDtos=restTemplate.getForObject("http://localhost:8087/api/cart/view/all?userId={userId}",List.class,userId);

        Double totalPrice = 0.0;
        for (CartItemsDto item : cartItemsDtos) {
            OrderItem orderItem=new OrderItem();
            orderItem.setProductId(item.getProductId());
            orderItem.setPrice(item.getPrice());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setProductName(item.getProductName());
            orderItem.setProductImage(item.getProductImage());
            orderItemList.add(orderItem);
            orderItemRepository.save(orderItem);

            if (item.getPrice() != null) {
                totalPrice = totalPrice + (item.getPrice() * item.getQuantity());
            }
        }
        order.setOrderItems(orderItemList);
        order.setTotalPrice(totalPrice);
        order.setOrderStatus(OrderStatus.PENDING);
        orderRepository.save(order);

//        OrderConfirmationEmailDto response = new OrderConfirmationEmailDto();
//        response.setOrderId(createOrderRequest.getUserId());
//        response.setEmail(createOrderRequest.getEmail());
//        restTemplate.patchForObject("http://USER-SERVICE/api/email/send/order",response,Void.class);

        return order;
    }
    public void updateOrderStatus(UUID orderId,OrderStatus status) {

        Order order=orderRepository.findOrderByUserId(orderId).get();
        UserDetailsDto userDetailsDto=restTemplate.getForObject("http://localhost:8087/user/email/request?userId={userId}",UserDetailsDto.class,order.getUserId());
        order.setEmail(userDetailsDto.getEmail());
        order.setUserName(userDetailsDto.getUsername());
        order.setOrderStatus(status);
        orderRepository.save(order);
        sendOrderConfirmation(order, userDetailsDto);
        restTemplate.delete("http://localhost:8087/api/cart/clear/items?userId={userId}",order.getUserId(),Void.class);

    }

    private void sendOrderConfirmation(Order order, UserDetailsDto userDetailsDto) {
        OrderConfirmationEmailDto orderConfirmationEmailDto=new OrderConfirmationEmailDto();
        orderConfirmationEmailDto.setOrderId(order.getOrderId());
        orderConfirmationEmailDto.setName(userDetailsDto.getUsername());
        orderConfirmationEmailDto.setEmail(userDetailsDto.getEmail());
        orderConfirmationEmailDto.setTime(LocalDateTime.now());
        restTemplate.postForObject("http://localhost:8087/api/email/send/order_confirmation",orderConfirmationEmailDto,void.class,order.getUserId());
    }


    @Override
    public List<Order> viewAllOrders(UUID userId) {

        return orderRepository.findAllOrdersByUserId(userId);
    }

    @Override
    public Order viewOrderById(UUID orderId) {
        return orderRepository.findById(orderId).orElseThrow(()->
             new RuntimeException("no order found")
        );}




    @Override
    public Order cancelOrder(UUID orderId) {
        return null;
    }

    @Override
    public OrderItem cancelItem(UUID orderItemId) {
        return null;
    }

    @Override
    public ReturnOrder createReturnRequest(UUID orderItemId) {
        return null;
    }

    @Override
    public void updateReturnStatus(UUID returnId, com.example.OrderService.enums.OrderStatus orderStatus) {

    }


}
