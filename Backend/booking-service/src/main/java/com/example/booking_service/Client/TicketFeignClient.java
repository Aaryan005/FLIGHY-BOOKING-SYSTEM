package com.example.booking_service.Client;

import com.example.booking_service.Dto.TicketRequest;
import com.example.booking_service.Dto.TicketResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(
        name = "ticket-service",
        url = "http://localhost:8084"
)
public interface TicketFeignClient {

    @PostMapping("/api/tickets/generate")
    TicketResponse generateTicket(
            @RequestBody TicketRequest request
    );

    @PutMapping("/api/tickets/cancel/{ticketId}")
    TicketResponse cancelTicket(
            @PathVariable Long ticketId
    );

    @GetMapping("/api/tickets/booking/{bookingId}")
    TicketResponse getTicketByBookingId(
            @PathVariable Long bookingId
    );
}
