package com.example.booking_service.Client;

import com.example.booking_service.Dto.FareRequest;
import com.example.booking_service.Dto.FareResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(
        name = "additional-service",
        url = "${additional.service.url}"
)
public interface FareFeignClient {

    @PostMapping("/api/fare/calculate")
    FareResponse calculateFare(
            @RequestBody FareRequest request
    );
}
