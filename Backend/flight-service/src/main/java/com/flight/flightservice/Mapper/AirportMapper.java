package com.flight.flightservice.Mapper;

import com.flight.flightservice.Dto.AirportRequest;
import com.flight.flightservice.Dto.AirportResponse;
import com.flight.flightservice.Entity.Airport;

public class AirportMapper {

    public static Airport toEntity(AirportRequest request) {

        Airport airport = new Airport();

        airport.setAirportCode(request.airportCode());
        airport.setAirportName(request.airportName());
        airport.setCity(request.city());
        airport.setCountry(request.country());
        airport.setAirportCharge(request.airportCharge());

        return airport;
    }

    public static AirportResponse toResponse(Airport airport) {

        return new AirportResponse(
                airport.getAirportId(),
                airport.getAirportCode(),
                airport.getAirportName(),
                airport.getCity(),
                airport.getCountry(),
                airport.getAirportCharge()
        );
    }
}