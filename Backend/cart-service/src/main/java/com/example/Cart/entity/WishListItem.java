package com.example.Cart.entity;

import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name="wishlistitem")
public class WishListItem {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID wishListItemid;

    private UUID productId;

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    private int quantity;

    public UUID getWishListItemid() {
        return wishListItemid;
    }

    public void setWishListItemid(UUID wishListItemid) {
        this.wishListItemid = wishListItemid;
    }

    public UUID getProductId() {
        return productId;
    }

    public void setProductId(UUID productId) {
        this.productId = productId;
    }


    public WishList getWishList() {
        return wishList;
    }

    public void setWishList(WishList wishList) {
        this.wishList = wishList;
    }

    @ManyToOne
    @JoinColumn(name = "wishlistid")
    private WishList wishList;
}
