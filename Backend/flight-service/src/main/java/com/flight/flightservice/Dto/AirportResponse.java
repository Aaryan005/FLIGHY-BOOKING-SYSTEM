package com.flight.flightservice.Dto;

import java.math.BigDecimal;

public record AirportResponse(

        Long airportId,

        String airportCode,

        String airportName,

        String city,

        String state,

        String country,

        BigDecimal airportCharge

) {
}