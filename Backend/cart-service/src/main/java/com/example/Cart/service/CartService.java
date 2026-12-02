package com.example.Cart.service;

import com.example.Cart.dto.CartItemsDto;
import com.example.Cart.entity.Cart;
import com.example.Cart.entity.CartItem;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public interface CartService {
    Cart createCart(UUID userId);

    Cart getcartByUserId(UUID cartId);


    CartItem addItemTOCart(UUID productId ,UUID userId,Integer quantity);

    CartItem updateItemInCart(CartItem cartItem,Integer quantity);

    void removeACartItemFromCart(UUID CartItemId);

    void clearCart(UUID cartId);

    List<CartItemsDto> getCartItemsByUserId(UUID userId);
    List<CartItemsDto> getAllCartItemsByUserId(UUID userId);




}
