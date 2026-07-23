package com.flight.flightservice.Client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "seat-service",
url = "http://localhost:8085")
public interface SeatClient {

    @PostMapping("/api/seats/generate/{flightId}")
    String generateSeats(
            @PathVariable("flightId") Long flightId
    );
}