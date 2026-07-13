package com.flight.Additionalservice.Repository;

import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Entity.ServicePricing;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ServicePricingRepository
        extends JpaRepository<ServicePricing, Long> {

    Optional<ServicePricing>
    findByServiceCode(ServiceCode serviceCode);

    Optional<ServicePricing> findById(Long id);
}
