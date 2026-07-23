package com.flight.Additionalservice.Controller;

import com.flight.Additionalservice.Dto.AdditionalServiceRequest;
import com.flight.Additionalservice.Dto.AdditionalServiceResponse;
import com.flight.Additionalservice.Service.AdditionalServices;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/additional-services")
@RequiredArgsConstructor
public class AdditionalServiceController {

    private final AdditionalServices additionalServices;

    @PostMapping
    public ResponseEntity<AdditionalServiceResponse>
    createAdditionalService(
            @RequestBody AdditionalServiceRequest request) {

        return ResponseEntity.ok(
                additionalServices.createAdditionalService(
                        request
                )
        );
    }

    @GetMapping("/{bookingId}")
    public ResponseEntity<AdditionalServiceResponse>
    getAdditionalServiceByBookingId(
            @PathVariable Long bookingId) {

        return ResponseEntity.ok(
                additionalServices
                        .getAdditionalServiceByBookingId(
                                bookingId
                        )
        );
    }

    @DeleteMapping("/{bookingId}")
    public ResponseEntity<Void>
    deleteAdditionalService(
            @PathVariable Long bookingId) {

        additionalServices.deleteAdditionalService(
                bookingId
        );

        return ResponseEntity.noContent().build();
    }
}