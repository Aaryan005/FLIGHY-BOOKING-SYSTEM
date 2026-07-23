package com.flight.MasterService.DTO;

public record AirportDistanceResponse(

        Long airportId,

        String airportCode,

        String airportName,

        Double distanceKm

) {}