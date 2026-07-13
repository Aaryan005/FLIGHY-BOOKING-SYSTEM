package com.example.booking_service.Dto;

import java.math.BigDecimal;

public record FlightResponse(

        Long flightId,
        String flightNumber,
        String airline,
        BigDecimal price

) {
}