package com.example.booking_service.Dto;

import java.math.BigDecimal;

public record TicketRequest(

        Long bookingId,
        BigDecimal totalFare

) {
}
