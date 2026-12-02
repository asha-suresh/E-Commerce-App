package com.example.Cart.service;

import com.example.Cart.dto.CartItemsDto;
import com.example.Cart.dto.ProductDto;
import com.example.Cart.entity.Cart;
import com.example.Cart.entity.CartItem;
import com.example.Cart.enums.CartStatus;
import com.example.Cart.repository.CartItemRepository;
import com.example.Cart.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.*;


@Service
public class CartServiceImpl implements CartService {

    @Autowired
    RestTemplate restTemplate;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;


    @Override
    public Cart createCart(UUID userId) {
        Cart usercart = new Cart();
        usercart.setCreatedAt(LocalDateTime.now());
        usercart.setUserId(userId);
        usercart.setStatus(CartStatus.ACTIVE);
        return cartRepository.save(usercart);

    }

    @Override
    public Cart getcartByUserId(UUID cartId) {
        return cartRepository.findCartByUserId(cartId).
                orElseThrow(() -> new RuntimeException("Cart not found"));
    }

    @Override
    public List<CartItemsDto> getCartItemsByUserId(UUID userId) {
        long startTime = System.currentTimeMillis();
        Cart cart = getcartByUserId(userId);
        List<CartItem> cartItemList=cart.getOrderItems();
        List<CartItemsDto> cartItemsDtoslist= new ArrayList<>();
        for(CartItem item :cartItemList){

            UUID productId=item.getProductId();
            Long quantity=item.getQuantity();

            ProductDto productDto = restTemplate.getForObject("http://product-service/api/product/get/info?productID=" + productId, ProductDto.class);

            ObjectMapper objectMapper = new ObjectMapper();
            CartItemsDto cartItemsDto = objectMapper.convertValue(productDto,CartItemsDto.class);
            cartItemsDto.setQuantity(quantity);
            cartItemsDtoslist.add(cartItemsDto);

        }

        long endTime = System.currentTimeMillis();
        long totalTimeTaken = endTime - startTime;
        System.out.println("Total time taken is :" + totalTimeTaken + " milliseconds");

        return cartItemsDtoslist;
    }

    @Override
    public List<CartItemsDto> getAllCartItemsByUserId(UUID userId) {
        long startTime = System.currentTimeMillis();
        Cart cart = getcartByUserId(userId);
        List<CartItem> cartItemList=cart.getOrderItems();
        List<UUID> productIds = new ArrayList<>();
        for(CartItem item :cartItemList){
            UUID productId=item.getProductId();
            productIds.add(productId);
        }
        Map<UUID,ProductDto> productDtos = restTemplate.postForObject("http://product-service/api/product/list/products", productIds, Map.class);


        //api call with that llist as request body -? return list of productdts
        List<CartItemsDto> cartItemsDtoslist= new ArrayList<>();

        for(CartItem item :cartItemList){

            CartItemsDto cartItemsDto=new CartItemsDto();
            cartItemsDto.setProductId(item.getProductId());
            cartItemsDto.setQuantity(item.getQuantity());
            cartItemsDto.setProductName(productDtos.get(item.getProductId()).getProductName());
            cartItemsDtoslist.add(cartItemsDto);
        }

        long endTime = System.currentTimeMillis();
        long totalTimeTaken = endTime - startTime;
        System.out.println("Total time taken is :" + totalTimeTaken + " milliseconds");

        return cartItemsDtoslist;
    }



    @Override
    public CartItem addItemTOCart(UUID productId, UUID userId, Integer quantity) {

        Cart cart = getcartByUserId(userId);

        List<CartItem> cartItemList = cart.getOrderItems();

        for(CartItem item : cartItemList){

            if(item.getProductId().equals(productId)){
                item.setQuantity(item.getQuantity() + quantity);
                return cartItemRepository.save(item);
            }

        }
        // adding new product to the cart

        CartItem newProduct = new CartItem();
        newProduct.setCart(cart);
        newProduct.setProductId(productId);
        newProduct.setQuantity(Long.valueOf(quantity));
        return cartItemRepository.save(newProduct);

    }

    @Override
    public CartItem updateItemInCart(CartItem cartItem,Integer quantity) {

        CartItem item = cartItemRepository.findById(cartItem.getCartItemid()).get();

           if (item.getProductId().equals(cartItem.getProductId())){
                item.setQuantity(item.getQuantity()+cartItem.getQuantity());
                return cartItemRepository.save(item);
            }


        return null;
    }

    @Override
    public void removeACartItemFromCart(UUID cartItemId) {

       CartItem cartItem = cartItemRepository.findById(cartItemId).orElseThrow(
               ()->new RuntimeException("product doesn't exist"));


       cartItemRepository.deleteById(cartItemId);
        System.out.println("item removed");

    }

    @Override
    public void clearCart(UUID userId) {

        Cart cart = getcartByUserId(userId);

        cartRepository.deleteAll();

    }

}
