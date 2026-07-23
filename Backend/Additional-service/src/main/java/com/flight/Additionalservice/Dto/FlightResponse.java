package com.flight.Additionalservice.Dto;

import java.math.BigDecimal;

public record FlightResponse(

        Long flightId,

        String flightNumber,

        Long sourceAirportId,

        Long destinationAirportId,

        BigDecimal baseFare

) {
}