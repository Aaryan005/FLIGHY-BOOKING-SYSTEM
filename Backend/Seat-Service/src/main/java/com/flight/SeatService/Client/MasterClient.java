package com.flight.SeatService.Client;

import com.flight.SeatService.DTO.AircraftResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "master-service",
        url = "http://localhost:8087")
public interface MasterClient {

    @GetMapping("/api/aircraft/{id}")
    AircraftResponse getAircraftById(
            @PathVariable Long id
    );
}
