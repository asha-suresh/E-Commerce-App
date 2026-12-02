package com.example.ProductTouchHome.service;

import com.example.ProductTouchHome.dto.ProductDto;
import com.example.ProductTouchHome.entity.Product;
import com.example.ProductTouchHome.entity.ProductImage;
import com.example.ProductTouchHome.repository.ProductImageRepository;
import com.example.ProductTouchHome.repository.ProductRepository;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;


import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.ObjectMapper;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductImageRepository productImageRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public Product addProduct(List<MultipartFile> images, ProductDto product) {
        validateProduct(images,product);
        Product newProduct = new Product();

        newProduct.setProductname(product.getProductName());
        newProduct.setProductDesicription(product.getProductDescription());
        newProduct.setProductDetails(product.getProductDetails());
        newProduct.setPrice(product.getPrice());
        newProduct.setDiscountPercentage(product.getDiscountPercentage());

        productRepository.save(newProduct);

        try {

            Path uploadDir = Paths.get("uploads");

            if(!Files.exists(uploadDir)){
                Files.createDirectories(uploadDir);
            }

            for(MultipartFile file : images){

                String fileName =
                        UUID.randomUUID() + "_"
                                + file.getOriginalFilename();

                Files.copy(
                        file.getInputStream(),
                        uploadDir.resolve(fileName)
                );

                ProductImage productImage =
                        new ProductImage();

                productImage.setImageUrl(fileName);
                productImage.setProduct(newProduct);

                productImageRepository.save(
                        productImage);
            }

        } catch(Exception e){
            throw new RuntimeException(
                    "Image upload failed");
        }

        return newProduct;
    }

    @Override
    public Product getAProduct(UUID productID) {
        Optional<Product> optionalProduct=productRepository.findById(productID);
        if(optionalProduct.isPresent()){
            return optionalProduct.get();
        }
        else throw new RuntimeException("product not found");
    }

    @Override
    public Page<Product> listAllProduct(Pageable pageable) {
        return productRepository.findAll( pageable);
    }

    @Override
    public void removeProduct(UUID productID) {
        Optional<Product> optionalProduct= productRepository.findById(productID);
            if(optionalProduct.isPresent()){
                productRepository.delete(optionalProduct.get());
            }
            else throw  new RuntimeException(" product not found");
    }

    @Override
    public Product updateProduct(List<MultipartFile> images,ProductDto product) {
        Product updatedItem=productRepository.findById(product.getProductId()).
                orElseThrow(()->new RuntimeException("product not found"));

            validateProduct(images,product);
            updatedItem.setProductname(product.getProductName());
            updatedItem.setProductDetails(product.getProductDetails());
            updatedItem.setProductDesicription(product.getProductDescription());
            updatedItem.setDiscountPercentage(product.getDiscountPercentage());
            updatedItem.setPrice(product.getPrice());
            updatedItem.setCategory(product.getCategory());


        return productRepository.save(updatedItem);
    }

    @Override
    public List<String> getAllCategories() {
        return productRepository.getAllCategories();

    }

    @Override
    public ProductDto getproductInfo(UUID productID) {

        Product product=getAProduct(productID);


        ObjectMapper mapper = new ObjectMapper();

        ProductDto productdto = mapper.convertValue(product, ProductDto.class);
        return productdto;
    }

    @Override
    public Map<UUID, ProductDto> getProductList(List<UUID> productIds) {
        Map<UUID, ProductDto> productDtoMap =new HashMap<>();
        for(UUID productId:productIds){
           ProductDto productDto= getproductInfo(productId);
           productDtoMap.put(productId,productDto);

        }

        return productDtoMap;
    }

    private static void validateProduct(List<MultipartFile> images,ProductDto product) {

        if(images == null || images.size() > 5){
            throw new RuntimeException(
                    " only upload 5 or less than 5 images");
        }
        if (StringUtils.isBlank(product.getProductName())) {
            throw new RuntimeException("product name is missing");
        }

        if (StringUtils.isBlank(product.getProductDescription())) {
            throw new RuntimeException("product description is missing");
        }

        if (StringUtils.isBlank(product.getCategory())) {
            throw new RuntimeException("category is missing");
        }

        if (product.getPrice() == null || product.getPrice() < 0) {
            throw new RuntimeException("price cannot be negative or null");
        }

        if (product.getDiscountPercentage() == null ||
                product.getDiscountPercentage() < 0 ||
                product.getDiscountPercentage() > 100) {
            throw new RuntimeException("invalid discount percentage");
        }
    }
}
