package com.flight.flightservice.Dto;

public record AirportRequest (

        String airportCode,
        String airportName,
        String city,
        String country

){
}
