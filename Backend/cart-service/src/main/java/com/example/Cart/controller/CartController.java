package com.example.Cart.controller;

import com.example.Cart.dto.CartItemsDto;
import com.example.Cart.entity.Cart;
import com.example.Cart.entity.CartItem;
import com.example.Cart.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping("/{cartId}")
    public ResponseEntity<Cart> getCartById(@PathVariable UUID cartId) {
        return ResponseEntity.ok(cartService.getcartByUserId(cartId));
    }

    @GetMapping("/view/items")
    public List<CartItemsDto> getCartItemsByUserId(@RequestParam UUID userId) {
        return cartService.getCartItemsByUserId(userId);
    }

    @GetMapping("/view/all")
    public List<CartItemsDto> getAllCartItemsByUserId(@RequestParam UUID userId) {
        return cartService.getCartItemsByUserId(userId);
    }

    @PostMapping("/{userId}/add/item")
    public ResponseEntity<CartItem> addItemToCart(
            @RequestParam UUID productId,
            @PathVariable UUID userId,
            @RequestParam Integer quantity) {

        return ResponseEntity.ok(cartService.addItemTOCart(productId, userId, quantity));
    }

    @PutMapping("/items")
    public ResponseEntity<CartItem> updateItemInCart(
            @RequestBody CartItem cartItem,
            @RequestParam Integer quantity) {

        return ResponseEntity.ok(
                cartService.updateItemInCart(cartItem, quantity)
        );
    }

    @DeleteMapping("/items/{cartItemId}")
    public ResponseEntity<String> removeCartItem(
            @PathVariable UUID cartItemId) {

        cartService.removeACartItemFromCart(cartItemId);
        return ResponseEntity.ok("Item removed successfully");
    }

    @DeleteMapping("/clear/items/{cartId}")
    public ResponseEntity<String> clearCart(
            @PathVariable UUID userid) {

        cartService.clearCart(userid);
        return ResponseEntity.ok("Cart cleared successfully");
    }


}
