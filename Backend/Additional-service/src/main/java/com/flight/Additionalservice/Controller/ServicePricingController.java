package com.flight.Additionalservice.Controller;

import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Entity.ServicePricing;
import com.flight.Additionalservice.Service.ServicePricingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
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
    public ResponseEntity<List<ServicePricing>> getAllPricing() {

        return ResponseEntity.ok(
                servicePricingService.getAllPricing()
        );
    }

    @GetMapping("/{serviceCode}")
    public ResponseEntity<ServicePricing> getPricingByServiceCode(
            @PathVariable ServiceCode serviceCode) {

        return ResponseEntity.ok(
                servicePricingService.getPricingByServiceCode(
                        serviceCode
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServicePricing> updatePricing(
            @PathVariable Long id,
            @RequestBody ServicePricing servicePricing) {

        return ResponseEntity.ok(
                servicePricingService.updatePricing(
                        id,
                        servicePricing
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePricing(
            @PathVariable Long id) {

        servicePricingService.deletePricing(id);

        return ResponseEntity.ok(
                "Service deleted successfully"
        );
    }
}