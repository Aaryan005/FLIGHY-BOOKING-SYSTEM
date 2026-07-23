package com.example.booking_service.Client;

import com.example.booking_service.Dto.FlightResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

@FeignClient(
        name = "flight-service",
        url = "http://localhost:8082"
)
public interface FlightFeignClient {

    @GetMapping("/api/flights/{flightId}")
    FlightResponse getFlightById(
            @PathVariable Long flightId
    );

    @PutMapping("/api/flights/decrease-seats/{flightId}/{count}")
    void decreaseAvailableSeats(
            @PathVariable Long flightId,
            @PathVariable Integer count
    );

    @PutMapping("/api/flights/increase-seats/{flightId}/{count}")
    void increaseAvailableSeats(
            @PathVariable Long flightId,
            @PathVariable Integer count
    );
}