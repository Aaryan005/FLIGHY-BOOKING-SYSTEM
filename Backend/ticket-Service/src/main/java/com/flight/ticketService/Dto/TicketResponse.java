package com.flight.ticketService.Dto;

import com.flight.ticketService.Entity.TicketStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record TicketResponse(

        Long ticketId,
        Long bookingId,
        String pnrNumber,
        TicketStatus ticketStatus,
        LocalDateTime issueDate,
        BigDecimal totalFare

) {
}
