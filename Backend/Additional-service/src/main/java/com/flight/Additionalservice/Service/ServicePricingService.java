package com.flight.Additionalservice.Service;

import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Entity.ServicePricing;

import java.math.BigDecimal;
import java.util.List;

public interface ServicePricingService {

    ServicePricing addPricing(ServicePricing servicePricing);

    List<ServicePricing> getAllPricing();

    ServicePricing getPricingByServiceCode(
            ServiceCode serviceCode);

    ServicePricing updatePrice(
            ServiceCode serviceCode,
            BigDecimal price
    );
}
