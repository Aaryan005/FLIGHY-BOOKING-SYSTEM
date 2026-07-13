package com.example.booking_service.Client;

import com.example.booking_service.Dto.FlightResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
        name = "flight-service",
        url = "http://localhost:8082"
)
public interface FlightFeignClient {

    @GetMapping("/api/flights/{flightId}")
    FlightResponse getFlightById(
            @PathVariable Long flightId
    );
}