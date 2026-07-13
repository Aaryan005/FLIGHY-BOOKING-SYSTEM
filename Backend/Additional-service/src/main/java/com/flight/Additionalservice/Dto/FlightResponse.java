package com.flight.Additionalservice.Dto;

import java.math.BigDecimal;

public record FlightResponse(
        Long flightId,
        String flightNumber,
        String sourceAirportCode,
        String destinationAirportCode,
        BigDecimal price
) {
}
