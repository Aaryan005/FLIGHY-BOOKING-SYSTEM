package com.flight.Additionalservice.Controller;

import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Entity.ServicePricing;
import com.flight.Additionalservice.Service.ServicePricingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/pricing")
@RequiredArgsConstructor
public class ServicePricingController {

    private final ServicePricingService servicePricingService;

    @PostMapping
    public ResponseEntity<ServicePricing> addPricing(
            @RequestBody ServicePricing servicePricing) {

        return ResponseEntity.ok(
                servicePricingService.addPricing(
                        servicePricing
                )
        );
    }

    @GetMapping
    public ResponseEntity<List<ServicePricing>>
    getAllPricing() {

        return ResponseEntity.ok(
                servicePricingService.getAllPricing()
        );
    }

    @GetMapping("/{serviceCode}")
    public ResponseEntity<ServicePricing>
    getPricingByServiceCode(
            @PathVariable ServiceCode serviceCode) {

        return ResponseEntity.ok(
                servicePricingService.getPricingByServiceCode(
                        serviceCode
                )
        );
    }

    @PutMapping("/{serviceCode}")
    public ResponseEntity<ServicePricing>
    updatePrice(
            @PathVariable ServiceCode serviceCode,
            @RequestParam BigDecimal price) {

        return ResponseEntity.ok(
                servicePricingService.updatePrice(
                        serviceCode,
                        price
                )
        );
    }
}