package com.example.OrderService.entity;

import com.example.OrderService.enums.OrderStatus;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "order_update")
public class OrderUpdate {

   @Id
   @GeneratedValue(strategy = GenerationType.UUID)
   private UUID orderUpdateId;

   @Enumerated(EnumType.STRING)
   private OrderStatus status;

   @Column(nullable = false)
   private LocalDateTime updatedAt;

   @ManyToOne(fetch = FetchType.LAZY)
   @JoinColumn(name = "order_item_id")
   private OrderItem orderItem;

   @ManyToOne(fetch = FetchType.LAZY)
   @JoinColumn(name = "return_order_id")
   private ReturnOrder returnOrder;

   public OrderUpdate() {
   }

   @PrePersist
   public void prePersist() {
      updatedAt = LocalDateTime.now();
   }

   public UUID getOrderUpdateId() {
      return orderUpdateId;
   }

   public void setOrderUpdateId(UUID orderUpdateId) {
      this.orderUpdateId = orderUpdateId;
   }

   public OrderStatus getStatus() {
      return status;
   }

   public void setStatus(OrderStatus status) {
      this.status = status;
   }

   public LocalDateTime getUpdatedAt() {
      return updatedAt;
   }

   public void setUpdatedAt(LocalDateTime updatedAt) {
      this.updatedAt = updatedAt;
   }

   public OrderItem getOrderItem() {
      return orderItem;
   }

   public void setOrderItem(OrderItem orderItem) {
      this.orderItem = orderItem;
   }

   public ReturnOrder getReturnOrder() {
      return returnOrder;
   }

   public void setReturnOrder(ReturnOrder returnOrder) {
      this.returnOrder = returnOrder;
   }
}