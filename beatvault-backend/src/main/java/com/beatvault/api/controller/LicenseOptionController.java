package com.beatvault.api.controller;

import com.beatvault.api.model.LicenseOption;
import com.beatvault.api.service.LicenseOptionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/products/{productId}/licenses")
public class LicenseOptionController {

    private final LicenseOptionService licenseOptionService;

    public LicenseOptionController(LicenseOptionService licenseOptionService) {
        this.licenseOptionService = licenseOptionService;
    }

    @PostMapping
    public ResponseEntity<LicenseOption> addLicense(@PathVariable UUID productId, @RequestBody Map<String, Object> payload) {
        String tierName = (String) payload.get("tierName");
        BigDecimal price = new BigDecimal(payload.get("price").toString());
        Integer distributionLimit = (Integer) payload.get("distributionLimit");
        String audioFormat = (String) payload.get("audioFormat");

        LicenseOption option = licenseOptionService.addLicenseToProduct(productId, tierName, price, distributionLimit, audioFormat);
        return new ResponseEntity<>(option, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<LicenseOption>> getLicenses(@PathVariable UUID productId) {
        List<LicenseOption> options = licenseOptionService.getLicensesForProduct(productId);
        return ResponseEntity.ok(options);
    }
}
