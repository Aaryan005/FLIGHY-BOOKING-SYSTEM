package com.flight.Additionalservice.Dto;

import java.math.BigDecimal;

public record AirportResponse(
        Long airportId,
        String airportCode,
        BigDecimal airportCharge
) {
}
