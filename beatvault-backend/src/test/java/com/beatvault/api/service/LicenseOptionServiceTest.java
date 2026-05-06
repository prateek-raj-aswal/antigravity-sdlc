package com.beatvault.api.service;

import com.beatvault.api.model.LicenseOption;
import com.beatvault.api.model.Product;
import com.beatvault.api.repository.LicenseOptionRepository;
import com.beatvault.api.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class LicenseOptionServiceTest {

    @Mock
    private LicenseOptionRepository licenseOptionRepository;

    @Mock
    private ProductRepository productRepository;

    private LicenseOptionService licenseOptionService;

    @BeforeEach
    void setUp() {
        licenseOptionService = new LicenseOptionService(licenseOptionRepository, productRepository);
    }

    @Test
    void testAddLicenseToProduct() {
        UUID productId = UUID.randomUUID();
        Product product = new Product();
        product.setId(productId);

        when(productRepository.findById(productId)).thenReturn(Optional.of(product));
        when(licenseOptionRepository.save(any(LicenseOption.class))).thenAnswer(i -> i.getArguments()[0]);

        LicenseOption option = licenseOptionService.addLicenseToProduct(
                productId, "Premium Lease", new BigDecimal("49.99"), 500000, "WAV"
        );

        assertNotNull(option);
        assertEquals("Premium Lease", option.getTierName());
        assertEquals(new BigDecimal("49.99"), option.getPrice());
        assertEquals(500000, option.getDistributionLimit());
        assertEquals(product, option.getProduct());

        verify(productRepository, times(1)).findById(productId);
        verify(licenseOptionRepository, times(1)).save(any(LicenseOption.class));
    }

    @Test
    void testAddLicenseToNonExistentProduct() {
        UUID productId = UUID.randomUUID();
        when(productRepository.findById(productId)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> {
            licenseOptionService.addLicenseToProduct(
                    productId, "Premium Lease", new BigDecimal("49.99"), 500000, "WAV"
            );
        });
    }
}
