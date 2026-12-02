package com.example.Cart.service;

import com.example.Cart.dto.WishListItemDto;
import com.example.Cart.entity.WishList;
import com.example.Cart.entity.WishListItem;

import java.util.List;
import java.util.UUID;

public interface WishListService {

    WishList createWishList(UUID userId);
    WishListItem addProductToWishList(WishListItem wishListItem,UUID userId, int quantity);
    WishListItem updateProductInWishList(WishListItem wishListItem,int quantity);
    void deleteProductInWishList(UUID wishListItemId);
    void clearWishList(UUID wishlistId);
    List<WishListItemDto> getAllproductsByuserId(UUID userid);


}
