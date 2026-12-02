package com.example.Cart.consumer;

import com.ecom.commons.events.UserRegisterEvent;
import com.example.Cart.service.CartService;
import com.example.Cart.service.WishListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class UserEventsUpdateConsumer {
    @Autowired
    private CartService cartService;

    @Autowired
    private WishListService wishListService;

    @KafkaListener(
            topics = "user_event",
            groupId = "user-creation-group"
    )
    public void consumePaymentSuccess(UserRegisterEvent event) {
        System.out.println("User Creation Event received for: " +event.getUserId());
        cartService.createCart(event.getUserId());
        wishListService.createWishList(event.getUserId());

    }
}
