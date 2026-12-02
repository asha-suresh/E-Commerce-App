package com.example.Cart.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.UUID;

@Entity
public class CartItem {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID cartItemid;

    private UUID productId;

    private Long quantity;

    public UUID getCartItemid() {
        return cartItemid;
    }

    public void setCartItemid(UUID cartItemid) {
        this.cartItemid = cartItemid;
    }

    public UUID getProductId() {
        return productId;
    }

    public void setProductId(UUID productId) {
        this.productId = productId;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public Cart getCart() {
        return cart;
    }

    public void setCart(Cart cart) {
        this.cart = cart;
    }

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "cartId")
    private Cart cart;


}
