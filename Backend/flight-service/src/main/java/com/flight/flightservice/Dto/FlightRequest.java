package com.flight.flightservice.Dto;

import com.flight.flightservice.Entity.FlightStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record FlightRequest(
        String flightNumber,
        String airline,
        Long scheduleId,
        Long routeId,
        Long aircraftId,
        Long sourceAirportId,
        Long destinationAirportId,
        LocalDateTime departureTime,
        LocalDateTime arrivalTime,
        BigDecimal price,
        Integer availableSeats,
        Integer totalSeats,
        FlightStatus status
) {
}