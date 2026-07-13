package com.flight.Additionalservice.Client;


import com.flight.Additionalservice.Dto.AirportResponse;
import com.flight.Additionalservice.Dto.FlightResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
        name = "flight-service",
        url = "${flight.service.url}"
)
public interface FlightFeignClient {

    @GetMapping("/api/flights/{flightId}")
    FlightResponse getFlightById(
            @PathVariable Long flightId
    );

    @GetMapping("/api/airports/code/{airportCode}")
    AirportResponse getAirportByCode(
            @PathVariable String airportCode
    );
}
