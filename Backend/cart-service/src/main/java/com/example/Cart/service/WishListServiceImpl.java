package com.example.Cart.service;

import com.example.Cart.dto.ProductDto;
import com.example.Cart.dto.WishListItemDto;
import com.example.Cart.entity.WishList;
import com.example.Cart.entity.WishListItem;
import com.example.Cart.enums.WishListStatus;
import com.example.Cart.repository.WishListItemRepository;
import com.example.Cart.repository.WishListRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class WishListServiceImpl implements WishListService{

   @Autowired
   private RestTemplate restTemplate;

   @Autowired
   private WishListRepository wishListRepository;

   @Autowired
   private WishListItemRepository wishListItemRepository;

    @Override
    public WishList createWishList(UUID userId) {

        if (wishListRepository.findWishListByUserId(userId).isPresent()) {
            throw new RuntimeException("WishList already exists for the user: " + userId);
        }

        WishList userwishList = new WishList();
        userwishList.setCreatedAt(LocalDateTime.now());
        userwishList.setStatus(WishListStatus.ACTIVE);
        userwishList.setUserId(userId);
        return wishListRepository.save(userwishList);
    }

    private WishList getWishListByUserId(UUID userId) {
        return wishListRepository.findWishListByUserId(userId)
                .orElseThrow(() -> new RuntimeException("WishList not found for user: " + userId));
    }

    @Override
    public WishListItem addProductToWishList(WishListItem wishListItem, UUID userId, int quantity) {

        WishList wishList = wishListRepository.findById(userId).get();

        List <WishListItem> items=wishListItemRepository.findById(wishList.getUserId()).stream().toList();

        //product already exist

        for(WishListItem item :items){
          if( item.getProductId().equals(wishListItem.getProductId())){
              item.setQuantity(wishListItem.getQuantity()+quantity);
              return wishListItemRepository.save(item);
          }
        }

        //Adding new product to wishList

        WishListItem userWishListItem = new WishListItem();
        userWishListItem.setProductId(wishListItem.getProductId());
        userWishListItem.setWishListItemid(wishListItem.getWishListItemid());
        userWishListItem.setWishList(wishListItem.getWishList());
        return wishListItemRepository.save(userWishListItem);


    }

    @Override
    public WishListItem updateProductInWishList(WishListItem wishListItem,int quantity) {

        List <WishListItem> items= (List<WishListItem>) wishListItemRepository.findById(wishListItem.getProductId())
                .orElseThrow(()->new RuntimeException("product not exist"));

        for(WishListItem item :items){
            if( item.getProductId().equals(wishListItem.getProductId())){
                item.setQuantity(wishListItem.getQuantity()+quantity);
                return wishListItemRepository.save(item);
            }
        }

        return null;
    }

    @Override
    public void deleteProductInWishList(UUID wishListItemId) {

        wishListItemRepository.deleteById(wishListItemId);
        System.out.println("item removed");

    }

    @Override
    public void clearWishList(UUID wishlistId) {

        wishListRepository.deleteAll();

    }

    @Override
    public List<WishListItemDto> getAllproductsByuserId(UUID userid) {

        WishList wishList=wishListRepository.findWishListByUserId(userid).get();
        List<WishListItem> wishListItems=wishList.getWishlistItems();
        List<UUID> productids = new ArrayList<>();
        for(WishListItem item:wishListItems){
            productids.add(item.getProductId());
        }
       Map<UUID,ProductDto> productDtoMap=restTemplate.postForObject("http://product-service/api/product/list/products",productids, Map.class);

        List<WishListItemDto>wishListItemDtos = new ArrayList<>();

        //productDtos.get(item.getProductId()).getProductName());

        for(WishListItem item:wishListItems){
            WishListItemDto wishListItemDto=new WishListItemDto();
            wishListItemDto.setProductId(item.getProductId());
            wishListItemDto.setProductName(productDtoMap.get(item.getProductId()).getProductName());
            wishListItemDtos.add(wishListItemDto);
    }
        return wishListItemDtos;
    }
}
