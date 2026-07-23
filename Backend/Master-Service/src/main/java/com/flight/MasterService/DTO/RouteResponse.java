package com.flight.MasterService.DTO;

public record RouteResponse(

        Long routeId,

        Long sourceAirportId,
        String sourceAirportCode,
        String sourceAirportName,

        Long destinationAirportId,
        String destinationAirportCode,
        String destinationAirportName,

        Double distance,

        Integer estimatedDuration,

        Boolean active

) {}