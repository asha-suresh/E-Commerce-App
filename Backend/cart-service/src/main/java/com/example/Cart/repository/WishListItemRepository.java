package com.example.Cart.repository;

import com.example.Cart.entity.WishListItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface WishListItemRepository extends JpaRepository<WishListItem, UUID> {


}
