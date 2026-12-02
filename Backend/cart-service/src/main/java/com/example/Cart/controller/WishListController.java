package com.example.Cart.controller;

import com.example.Cart.dto.WishListItemDto;
import com.example.Cart.entity.WishList;
import com.example.Cart.entity.WishListItem;
import com.example.Cart.service.WishListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/wishlist")
public class WishListController {

    @Autowired
    private WishListService wishListService;


    @PostMapping("/{userId}/items")
    public ResponseEntity<WishListItem> addProductToWishList(
            @RequestBody WishListItem wishListItem,
            @PathVariable UUID userId,
            @RequestParam int quantity) {

        return ResponseEntity.ok(
                wishListService.addProductToWishList(
                        wishListItem,
                        userId,
                        quantity
                )
        );
    }

    @GetMapping("/get/wishlistitems")
    public ResponseEntity<List<WishListItemDto>> getWishList(@RequestParam UUID userId){
       return ResponseEntity.ok(wishListService.getAllproductsByuserId(userId));
    }

    @PutMapping("/items")
    public ResponseEntity<WishListItem> updateProductInWishList(
            @RequestBody WishListItem wishListItem,
            @RequestParam int quantity) {

        return ResponseEntity.ok(
                wishListService.updateProductInWishList(
                        wishListItem,
                        quantity
                )
        );
    }

    @DeleteMapping("/items/{wishListItemId}")
    public ResponseEntity<String> deleteProductInWishList(
            @PathVariable UUID wishListItemId) {

        wishListService.deleteProductInWishList(wishListItemId);

        return ResponseEntity.ok("Product removed from wishlist");
    }

    @DeleteMapping("/{wishListId}")
    public ResponseEntity<String> clearWishList(
            @PathVariable UUID wishListId) {

        wishListService.clearWishList(wishListId);

        return ResponseEntity.ok("Wishlist cleared successfully");
    }
}