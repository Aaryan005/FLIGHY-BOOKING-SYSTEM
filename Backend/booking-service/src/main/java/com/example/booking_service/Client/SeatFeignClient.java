package com.example.booking_service.Client;

import com.example.booking_service.Dto.SeatReleaseRequest;
import com.example.booking_service.Dto.SeatReservationRequest;
import com.example.booking_service.Dto.SeatResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(
        name = "seat-service",
        url = "http://localhost:8085"
)
public interface SeatFeignClient {

    @PostMapping("/api/seats/reserve")
    SeatResponse reserveSeat(
            @RequestBody
            SeatReservationRequest request
    );

    @PostMapping("/api/seats/release")
    SeatResponse releaseSeat(
            @RequestBody
            SeatReleaseRequest request
    );
    @GetMapping("/api/seats/{seatId}")
    SeatResponse getSeatById(
            @PathVariable Long seatId
    );
}