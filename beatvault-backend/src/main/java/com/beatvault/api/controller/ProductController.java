package com.beatvault.api.controller;

import com.beatvault.api.model.Product;
import com.beatvault.api.model.ProductType;
import com.beatvault.api.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<Product> createProduct(
            @RequestParam("title") String title,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam("productType") ProductType productType,
            @RequestParam(value = "bpm", required = false) Integer bpm,
            @RequestParam(value = "musicKey", required = false) String musicKey,
            @RequestParam(value = "coverImage", required = false) MultipartFile coverImage,
            @RequestParam("assetFile") MultipartFile assetFile) {

        Product product = productService.uploadProduct(title, description, productType, bpm, musicKey, coverImage, assetFile);
        return new ResponseEntity<>(product, HttpStatus.CREATED);
    }
}
