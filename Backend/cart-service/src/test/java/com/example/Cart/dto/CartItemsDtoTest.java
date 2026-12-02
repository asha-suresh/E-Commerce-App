package com.example.Cart.dto;

import org.junit.jupiter.api.Test;
import org.junit.platform.commons.util.FunctionUtils;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class CartItemsDtoTest {

    private CartItemsDto uut;

    @Test
    void getPrice() {
        Double price =100.00;
        uut= new CartItemsDto();

        uut.setPrice(price);

        assertEquals(price,uut.getPrice());
    }

    @Test
    void getQuantity() {
        Long quantity = 10L;
        uut=new CartItemsDto();

        uut.setQuantity(quantity);

        assertEquals(quantity,uut.getQuantity());
    }

    @Test
    void getProductName() {
        String productName="apple";
        uut=new CartItemsDto();

        uut.setProductName(productName);

        assertEquals(productName,uut.getProductName());

    }

    @Test
    void getProductImage() {
        String productImage = "image";
        uut=new CartItemsDto();

        uut.setProductImage(productImage);

        assertEquals(productImage,uut.getProductImage());
    }

    @Test
    void getProductId() {
        UUID productId=UUID.randomUUID();
        uut= new CartItemsDto();

        uut.setProductId(productId);

        assertEquals(productId,uut.getProductId());
    }
}