package com.flight.flightservice.Dto;

import com.flight.flightservice.Entity.FlightStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record FlightResponse(

        Long flightId,

        String flightNumber,

        Long scheduleId,

        Long routeId,

        Long aircraftId,

        Long sourceAirportId,

        Long destinationAirportId,

        String sourceAirportCode,

        String destinationAirportCode,

        String sourceCity,

        String destinationCity,

        LocalDate flightDate,

        LocalDateTime departureTime,

        LocalDateTime arrivalTime,

        BigDecimal baseFare,

        Integer availableSeats,

        Integer bookedSeats,

        Integer totalSeats,

        FlightStatus status,

        Boolean active

) {}