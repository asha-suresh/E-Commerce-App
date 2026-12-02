package com.example.Cart.entity;

import com.example.Cart.enums.CartStatus;
import com.example.Cart.enums.WishListStatus;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "wishlist")
public class WishList {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "wishlistid")
    private UUID wishListId;

    private UUID userId;

    private LocalDateTime createdAt;

    @Enumerated(EnumType.STRING)
    private WishListStatus status;

    public UUID getWishListId() {
        return wishListId;
    }

    public void setWishListId(UUID wishListId) {
        this.wishListId = wishListId;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public WishListStatus getStatus() {
        return status;
    }

    public void setStatus(WishListStatus status) {
        this.status = status;
    }

    public List<WishListItem> getWishlistItems() {
        return wishlistItems;
    }

    public void setWishlistItems(List<WishListItem> wishlistItems) {
        this.wishlistItems = wishlistItems;
    }

    @OneToMany(mappedBy = "wishList",
            cascade = CascadeType.ALL)
    private List<WishListItem> wishlistItems;
}
     