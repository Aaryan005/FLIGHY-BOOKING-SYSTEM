package com.flight.ticketService.Dto;

import com.flight.ticketService.Entity.TicketStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record TicketResponse(

        Long ticketId,

        Long bookingId,

        String pnrNumber,

        TicketStatus ticketStatus,

        LocalDateTime issueDate,

        BigDecimal totalFare,

        Long flightId,

        String flightNumber,

        String sourceCity,

        String destinationCity,

        LocalDate flightDate,

        List<PassengerTicketResponse> passengers

) {
}