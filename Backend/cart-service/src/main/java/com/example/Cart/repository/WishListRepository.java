package com.example.Cart.repository;

import com.example.Cart.entity.WishList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface WishListRepository extends JpaRepository<WishList, UUID> {
    Optional<WishList> findWishListByUserId(UUID uuid);
}
