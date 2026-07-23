package com.flight.ticketService.Dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record FlightResponse(

        Long flightId,

        String flightNumber,

        Long sourceAirportId,

        Long destinationAirportId,

        String sourceAirportCode,

        String destinationAirportCode,

        String sourceCity,

        String destinationCity,

        LocalDate flightDate,

        LocalDateTime departureTime,

        LocalDateTime arrivalTime,

        BigDecimal baseFare

) {
}