package com.example.Cart.dto;

import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class WishListItemDtoTest {

    private WishListItemDto uut;

    @Test
    void wishlistDtoTest_withparms(){
        UUID productId = UUID.randomUUID();
        String productImage="img";
        String productName="apple";
        Long quantity=2L;
        Double price=121.0;

        uut=new WishListItemDto();

        uut.setProductName(productName);
        uut.setProductId(productId);
        uut.setPrice(price);
        uut.setProductImage(productImage);
        uut.setQuantity(quantity);

        assertEquals(productId,uut.getProductId());
        assertEquals(productName,uut.getProductName());
        assertEquals(productImage,uut.getProductImage());
        assertEquals(quantity,uut.getQuantity());
        assertEquals(price,uut.getPrice());

    }
    @Test
    void wishlistDtotest_withoutparams(){
        UUID productId = UUID.randomUUID();
        String productImage="img";
        String productName="apple";
        Long quantity=2L;
        Double price=121.0;

        uut=new WishListItemDto(productId,productImage,productName,price,quantity);

        assertEquals(productId,uut.getProductId());
        assertEquals(productName,uut.getProductName());
        assertEquals(productImage,uut.getProductImage());
        assertEquals(quantity,uut.getQuantity());
        assertEquals(price,uut.getPrice());



    }

}