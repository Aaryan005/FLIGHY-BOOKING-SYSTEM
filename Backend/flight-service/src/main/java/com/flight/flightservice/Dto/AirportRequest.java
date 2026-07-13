package com.flight.flightservice.Dto;

import java.math.BigDecimal;

public record AirportRequest (

        String airportCode,
        String airportName,
        String city,
        String country,
        BigDecimal airportCharge

){
}
