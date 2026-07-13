package com.flight.Additionalservice.Service.ServiceImpl;

import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Entity.ServicePricing;
import com.flight.Additionalservice.Repository.ServicePricingRepository;
import com.flight.Additionalservice.Service.ServicePricingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ServicePricingServiceImpl
        implements ServicePricingService {

    private final ServicePricingRepository servicePricingRepository;

    @Override
    public ServicePricing addPricing(
            ServicePricing servicePricing) {

        return servicePricingRepository.save(
                servicePricing
        );
    }

    @Override
    public List<ServicePricing> getAllPricing() {

        return servicePricingRepository.findAll();
    }

    @Override
    public ServicePricing getPricingByServiceCode(
            ServiceCode serviceCode) {

        return servicePricingRepository
                .findByServiceCode(serviceCode)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Pricing not found for : "
                                        + serviceCode
                        ));
    }

    @Override
    public ServicePricing updatePrice(
            ServiceCode serviceCode,
            BigDecimal price) {

        ServicePricing servicePricing =
                servicePricingRepository
                        .findByServiceCode(serviceCode)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Pricing not found for : "
                                                + serviceCode
                                ));

        servicePricing.setPrice(price);

        return servicePricingRepository.save(
                servicePricing
        );
    }
}