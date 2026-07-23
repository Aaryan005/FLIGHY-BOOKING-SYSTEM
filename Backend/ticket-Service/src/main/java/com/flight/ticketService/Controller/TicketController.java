package com.flight.ticketService.Controller;

import com.flight.ticketService.Dto.TicketRequest;
import com.flight.ticketService.Dto.TicketResponse;
import com.flight.ticketService.Service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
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

    @GetMapping("/booking/{bookingId}/pdf")
    public ResponseEntity<byte[]> downloadPdf(
            @PathVariable Long bookingId
    ) {

        byte[] pdf =
                ticketService.generateTicketPdf(
                        bookingId
                );

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=SkyWay-Ticket.pdf"
                )
                .contentType(
                        MediaType.APPLICATION_PDF
                )
                .body(pdf);
    }
}