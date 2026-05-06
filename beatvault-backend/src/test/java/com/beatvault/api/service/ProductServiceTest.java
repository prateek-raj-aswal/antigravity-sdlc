package com.beatvault.api.service;

import com.beatvault.api.model.Product;
import com.beatvault.api.model.ProductType;
import com.beatvault.api.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.api.io.TempDir;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    private ProductService productService;

    @TempDir
    Path tempDir;

    @BeforeEach
    void setUp() {
        productService = new ProductService(productRepository, tempDir.toString());
    }

    @Test
    void testUploadDrumKit() {
        MultipartFile assetFile = new MockMultipartFile("assetFile", "kit.zip", "application/zip", "dummy data".getBytes());
        MultipartFile coverImage = new MockMultipartFile("coverImage", "cover.jpg", "image/jpeg", "image data".getBytes());

        when(productRepository.save(any(Product.class))).thenAnswer(i -> i.getArguments()[0]);

        Product product = productService.uploadProduct("My Kit", "Cool kit", ProductType.DRUM_KIT, null, null, coverImage, assetFile);

        assertNotNull(product);
        assertEquals("My Kit", product.getTitle());
        assertEquals(ProductType.DRUM_KIT, product.getProductType());
        assertTrue(product.getFileUrl().startsWith("/uploads/assets/"));
        assertTrue(product.getCoverImageUrl().startsWith("/uploads/covers/"));
        assertNull(product.getPreviewUrl()); // Not a beat

        verify(productRepository, times(1)).save(any(Product.class));
    }

    @Test
    void testUploadBeat() {
        MultipartFile assetFile = new MockMultipartFile("assetFile", "beat.wav", "audio/wav", "audio data".getBytes());

        when(productRepository.save(any(Product.class))).thenAnswer(i -> i.getArguments()[0]);

        Product product = productService.uploadProduct("Trap Beat", "Banger", ProductType.BEAT, 140, "C Minor", null, assetFile);

        assertNotNull(product);
        assertEquals("Trap Beat", product.getTitle());
        assertEquals(ProductType.BEAT, product.getProductType());
        assertTrue(product.getFileUrl().startsWith("/uploads/assets/"));
        assertNull(product.getCoverImageUrl());
        // Since FFmpeg might fail in the CI/Test environment without a valid file/binary,
        // we just verify the rest of the object state.
        
        verify(productRepository, times(1)).save(any(Product.class));
    }
}
