package com.example.Cart.service;

import com.example.Cart.entity.WishList;
import com.example.Cart.enums.WishListStatus;
import com.example.Cart.repository.WishListItemRepository;
import com.example.Cart.repository.WishListRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class WishListServiceImplTest {

    @Mock
    private RestTemplate restTemplate;

    @Mock
    private WishListItemRepository wishListItemRepository;

    @Mock
    private WishListRepository wishListRepository;

    @InjectMocks
    private WishListServiceImpl uut;

    private UUID userId;

    @BeforeEach
    void setup(){
       userId= UUID.randomUUID();

    }

    @Test
    void createWishListAndSavetoWishList(){
        WishList userwishList = new WishList();
        userwishList.setCreatedAt(LocalDateTime.now());
        userwishList.setStatus(WishListStatus.ACTIVE);
        userwishList.setUserId(userId);

        when(wishListRepository.findWishListByUserId(userId))
                .thenReturn(Optional.empty());

        when(wishListRepository.save(any(WishList.class)))
                .thenReturn(userwishList);

        WishList savedWishList= uut.createWishList(userId);



        assertEquals(savedWishList,userwishList);
        assertEquals(savedWishList.getUserId(),userId);
        verify(wishListRepository).save(any(WishList.class));


    }


     @Test
    void createWishList_whenUserExists() {
         WishList userwishList = new WishList();
         userwishList.setCreatedAt(LocalDateTime.now());
         userwishList.setStatus(WishListStatus.ACTIVE);
         userwishList.setUserId(userId);

         when(wishListRepository.findWishListByUserId(userId))
                 .thenReturn(Optional.of(userwishList));

            RuntimeException exception = assertThrows(
                 RuntimeException.class,
                 () -> uut.createWishList(userId)
         );

         assertEquals("WishList already exists for the user: " + userId,exception.getMessage());
    }


}