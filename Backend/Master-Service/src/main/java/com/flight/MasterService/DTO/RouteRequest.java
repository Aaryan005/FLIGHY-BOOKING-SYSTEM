package com.flight.MasterService.DTO;

import java.math.BigDecimal;

public record RouteRequest(

        Long sourceAirportId,
        Long destinationAirportId,
        Double distance,
        Integer estimatedDuration,
        Boolean active

) {
    public static record AirportRequest (

            String airportCode,
            String airportName,
            String city,
            String country,
            BigDecimal airportCharge

    ){
    }

    public static record AirportResponse(
            Long airportId,
            String airportCode,
            String airportName,
            String city,
            String country,
            BigDecimal airportCharge
    ) {
    }
}
