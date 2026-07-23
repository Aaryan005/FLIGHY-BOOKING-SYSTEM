package com.flight.MasterService.DTO;

public record AirportRequest(

        String airportCode,
        String airportName,
        String city,
        String state,
        String country,
        Double latitude,
        Double longitude,
        Boolean active

) {}
