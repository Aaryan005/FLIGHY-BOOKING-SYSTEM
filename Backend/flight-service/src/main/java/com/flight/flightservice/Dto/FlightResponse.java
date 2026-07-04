package com.flight.flightservice.Dto;

import com.flight.flightservice.Entity.FlightStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record FlightResponse(
        Long flightId,
        String flightNumber,
        String airline,
        String sourceAirportCode,
        String destinationAirportCode,
        String sourceCity,
        String destinationCity,
        LocalDateTime departureTime,
        LocalDateTime arrivalTime,
        Integer durationMinutes,
        String duration,
        BigDecimal price,
        Integer availableSeats,
        Integer totalSeats,
        FlightStatus status
) {
}