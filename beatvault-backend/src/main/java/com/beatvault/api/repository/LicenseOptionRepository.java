package com.beatvault.api.repository;

import com.beatvault.api.model.LicenseOption;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface LicenseOptionRepository extends JpaRepository<LicenseOption, UUID> {
    List<LicenseOption> findByProductId(UUID productId);
}
