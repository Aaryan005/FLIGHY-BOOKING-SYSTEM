package com.flight.flightservice.Dto;

public record RouteResponse(

        Long routeId,
        Long sourceAirportId,
        Long destinationAirportId,
        Double distance,
        Integer estimatedDuration,
        Boolean active

) {
}