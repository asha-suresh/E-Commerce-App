package com.example.Cart.dto;

import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class ProductDtoTest {
     ProductDto uut;
    
    @Test
    void createProductDto_withParams(){
         UUID productId=UUID.randomUUID();
         String productName="apple";
         String productDetails="fruits";
         String productDescription="fruitss";
         String category="fruits";
         Double price=12.00;
         Double discountPercentage=0.2;

        uut=new ProductDto(productId,productDetails,productName,productDescription,category,price,discountPercentage);

        assertEquals(productId,uut.getProductId());
        assertEquals(price,uut.getPrice());
        assertEquals(productName,uut.getProductName());
        assertEquals(productDetails,uut.getProductDetails());
        assertEquals(productDescription,uut.getProductDescription());
        assertEquals(category,uut.getCategory());
        assertEquals(price,uut.getPrice());
        assertEquals(discountPercentage,uut.getDiscountPercentage());
    }

    @Test
    void createProductDto_withoutParams(){
        UUID productId=UUID.randomUUID();
        String productName="apple";
        String productDetails="fruits";
        String productDescription="fruitss";
        String category="fruits";
        Double price=12.00;
        Double discountPercentage=0.2;

        uut=new ProductDto();

        uut.setProductId(productId);
        uut.setProductName(productName);
        uut.setProductDetails(productDetails);
        uut.setProductDescription(productDescription);
        uut.setCategory(category);
        uut.setDiscountPercentage(discountPercentage);
        uut.setPrice(price);

        assertEquals(productId,uut.getProductId());
        assertEquals(price,uut.getPrice());
        assertEquals(productName,uut.getProductName());
        assertEquals(productDetails,uut.getProductDetails());
        assertEquals(productDescription,uut.getProductDescription());
        assertEquals(category,uut.getCategory());
        assertEquals(price,uut.getPrice());
        assertEquals(discountPercentage,uut.getDiscountPercentage());
    }

}