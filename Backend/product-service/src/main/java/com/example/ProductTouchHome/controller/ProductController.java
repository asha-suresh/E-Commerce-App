package com.example.ProductTouchHome.controller;

import com.example.ProductTouchHome.dto.ProductDto;
import com.example.ProductTouchHome.entity.Product;
import com.example.ProductTouchHome.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/product")
public class ProductController {

    @Autowired
    private ProductService productService;


    @Autowired
    private Environment environment;

    @PostMapping(value = "/add",consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> addProduct(@RequestPart String productJson, @RequestPart List<MultipartFile> images){
        try {
            ObjectMapper mapper = new ObjectMapper();

            ProductDto product = mapper.readValue(productJson, ProductDto.class);

            Product responseBody = productService.addProduct(images, product);
            return new ResponseEntity<>(responseBody, HttpStatus.valueOf(200));
        } catch(Exception e){
            throw new RuntimeException("Image upload failed");
        }
    }
    @GetMapping("/test")
    public String test() {
        System.out.println("test");
        return "Instance: "
                + environment.getProperty("eureka.instance.instance-id")
                + ", Port: "
                + environment.getProperty("local.server.port");
    }

    @GetMapping("/myname")
    public String name() {
        return "Asha Suresh";
    }

    @GetMapping("/get")
    public ResponseEntity <Product> getAProduct(@RequestParam UUID productID){
        Product responsebody =productService.getAProduct(productID);
        return new ResponseEntity<>(responsebody,HttpStatus.valueOf(200));

    }

    @GetMapping("/get/info")
    public ResponseEntity <ProductDto> getproductInfo(@RequestParam UUID productID){
        ProductDto responsebody =productService.getproductInfo(productID);
        return new ResponseEntity<>(responsebody,HttpStatus.valueOf(200));

    }

    @GetMapping("/list")
    public ResponseEntity<Page<Product>> listAllProduct( @RequestParam(defaultValue = "0") int pageNo,
                                  @RequestParam(defaultValue = "5") int pageSize,
                                  @RequestParam(defaultValue = "productname") String sortBy,
                                  @RequestParam(defaultValue = "asc") String sortDir){

        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(pageNo, pageSize,sort);

       return ResponseEntity.ok(productService.listAllProduct(pageable));

    }
    @GetMapping("/listCategory")
    public List<String> getAllCategories(){
        return productService.getAllCategories();
    }

    @DeleteMapping("/")
    public  ResponseEntity<Void> removeProduct(@RequestParam UUID productID){
        productService.removeProduct(productID);
        return new ResponseEntity<>(HttpStatus.valueOf(200));
    }

    @PutMapping(value ="/update",consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> updateProduct(@RequestPart ProductDto product,@RequestPart List<MultipartFile> images){
        return new ResponseEntity<>( productService.updateProduct(images,product),HttpStatus.valueOf(200));

    }
    @PostMapping("/list/products")
    public ResponseEntity<Map<UUID, ProductDto>> findProductsList(@RequestBody List<UUID> productIds) {
        return new ResponseEntity<>(productService.getProductList(productIds),HttpStatus.OK);
    }
}
