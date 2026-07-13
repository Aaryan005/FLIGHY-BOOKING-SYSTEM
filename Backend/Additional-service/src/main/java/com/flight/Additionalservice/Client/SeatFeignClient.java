package com.flight.Additionalservice.Client;

import com.flight.Additionalservice.Dto.SeatResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
        name = "seat-service",
        url = "${seat.service.url}"
)
public interface SeatFeignClient {

    @GetMapping("/api/seats/{seatId}")
    SeatResponse getSeatById(
            @PathVariable Long seatId
    );
}