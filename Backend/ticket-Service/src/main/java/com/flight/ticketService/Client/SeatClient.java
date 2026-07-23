package com.flight.ticketService.Client;

import com.flight.ticketService.Dto.SeatResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "SEAT-SERVICE",url = "http://localhost:8085")
public interface SeatClient {

    @GetMapping("/api/seats/{seatId}")
    SeatResponse getSeatById(
            @PathVariable Long seatId
    );
}