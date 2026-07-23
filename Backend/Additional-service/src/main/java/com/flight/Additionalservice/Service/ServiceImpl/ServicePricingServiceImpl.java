package com.flight.Additionalservice.Service.ServiceImpl;

import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Entity.ServicePricing;
import com.flight.Additionalservice.Exception.ServiceNotFoundException;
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
    public ServicePricing updatePricing(
            Long id,
            ServicePricing updatedService) {

        ServicePricing existing =
                servicePricingRepository
                        .findById(id)
                        .orElseThrow(
                                () -> new ServiceNotFoundException(
                                        "Service not found with id: " + id
                                )
                        );

        existing.setServiceCode(
                updatedService.getServiceCode()
        );

        existing.setServiceName(
                updatedService.getServiceName()
        );

        existing.setDescription(
                updatedService.getDescription()
        );

        existing.setPrice(
                updatedService.getPrice()
        );

        existing.setActive(
                updatedService.getActive()
        );

        return servicePricingRepository.save(
                existing
        );
    }

    @Override
    public void deletePricing(Long id) {

        ServicePricing servicePricing =
                servicePricingRepository
                        .findById(id)
                        .orElseThrow(
                                () ->
                                        new ServiceNotFoundException(
                                                "Service not found with id : "
                                                        + id
                                        )
                        );

        servicePricingRepository.delete(
                servicePricing
        );
    }
}