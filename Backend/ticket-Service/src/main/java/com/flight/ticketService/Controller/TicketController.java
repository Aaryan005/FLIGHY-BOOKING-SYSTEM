package com.flight.ticketService.Controller;

import com.flight.ticketService.Dto.TicketRequest;
import com.flight.ticketService.Dto.TicketResponse;
import com.flight.ticketService.Service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    @PostMapping("/generate")
    public TicketResponse generateTicket(
            @Valid @RequestBody TicketRequest request) {

        return ticketService.generateTicket(request);
    }

    @GetMapping("/{ticketId}")
    public TicketResponse getTicketById(
            @PathVariable Long ticketId) {

        return ticketService.getTicketById(ticketId);
    }

    @GetMapping("/booking/{bookingId}")
    public TicketResponse getTicketByBookingId(
            @PathVariable Long bookingId) {

        return ticketService.getTicketByBookingId(bookingId);
    }

    @PutMapping("/cancel/{ticketId}")
    public TicketResponse cancelTicket(
            @PathVariable Long ticketId) {

        return ticketService.cancelTicket(ticketId);
    }

    @GetMapping("/pnr/{pnrNumber}")
    public TicketResponse getTicketByPnr(
            @PathVariable String pnrNumber) {

        return ticketService.getTicketByPnr(
                pnrNumber
        );
    }
}