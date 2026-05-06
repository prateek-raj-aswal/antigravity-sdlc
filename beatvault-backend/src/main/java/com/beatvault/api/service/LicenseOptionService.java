package com.beatvault.api.service;

import com.beatvault.api.model.LicenseOption;
import com.beatvault.api.model.Product;
import com.beatvault.api.repository.LicenseOptionRepository;
import com.beatvault.api.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class LicenseOptionService {

    private final LicenseOptionRepository licenseOptionRepository;
    private final ProductRepository productRepository;

    public LicenseOptionService(LicenseOptionRepository licenseOptionRepository, ProductRepository productRepository) {
        this.licenseOptionRepository = licenseOptionRepository;
        this.productRepository = productRepository;
    }

    public LicenseOption addLicenseToProduct(UUID productId, String tierName, BigDecimal price, Integer distributionLimit, String audioFormat) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        LicenseOption licenseOption = LicenseOption.builder()
                .product(product)
                .tierName(tierName)
                .price(price)
                .distributionLimit(distributionLimit)
                .audioFormat(audioFormat)
                .build();

        return licenseOptionRepository.save(licenseOption);
    }

    public List<LicenseOption> getLicensesForProduct(UUID productId) {
        return licenseOptionRepository.findByProductId(productId);
    }
}
