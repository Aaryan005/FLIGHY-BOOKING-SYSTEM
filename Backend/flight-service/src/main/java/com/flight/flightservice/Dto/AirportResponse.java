package com.flight.flightservice.Dto;

public record AirportResponse(
        Long airportId,
        String airportCode,
        String airportName,
        String city,
        String country
) {
}