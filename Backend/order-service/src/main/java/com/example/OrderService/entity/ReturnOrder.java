package com.example.OrderService.entity;

import com.example.OrderService.enums.OrderStatus;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "return_order")
public class ReturnOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "return_order_id")
    private UUID returnId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_item_id")
    private OrderItem orderItem;

    private UUID userId;

    @Enumerated(EnumType.STRING)
    private OrderStatus returnStatus;

    @OneToMany(
            mappedBy = "returnOrder",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<OrderUpdate> updates = new ArrayList<>();

    public ReturnOrder() {
    }

    public void addUpdate(OrderUpdate update) {
        updates.add(update);
        update.setReturnOrder(this);
    }

    public void removeUpdate(OrderUpdate update) {
        updates.remove(update);
        update.setReturnOrder(null);
    }

    public UUID getReturnId() {
        return returnId;
    }

    public void setReturnId(UUID returnId) {
        this.returnId = returnId;
    }

    public OrderItem getOrderItem() {
        return orderItem;
    }

    public void setOrderItem(OrderItem orderItem) {
        this.orderItem = orderItem;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public OrderStatus getReturnStatus() {
        return returnStatus;
    }

    public void setReturnStatus(OrderStatus returnStatus) {
        this.returnStatus = returnStatus;
    }

    public List<OrderUpdate> getUpdates() {
        return updates;
    }

    public void setUpdates(List<OrderUpdate> updates) {
        this.updates = updates;
    }
}