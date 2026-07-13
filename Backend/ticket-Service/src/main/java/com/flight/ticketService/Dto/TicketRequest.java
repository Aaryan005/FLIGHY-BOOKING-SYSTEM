package com.flight.ticketService.Dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public record TicketRequest(


        @NotNull(message = "Booking ID is required")
        Long bookingId,


        @Positive(message = "Fare must be greater than zero")
        BigDecimal totalFare

) {
}
