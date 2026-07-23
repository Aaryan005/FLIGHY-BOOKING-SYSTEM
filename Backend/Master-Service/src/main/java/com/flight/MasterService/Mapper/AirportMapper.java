package com.flight.MasterService.Mapper;

import com.flight.MasterService.DTO.AirportRequest;
import com.flight.MasterService.DTO.AirportResponse;
import com.flight.MasterService.Entity.Airport;
import org.springframework.stereotype.Component;

@Component
public class AirportMapper {

    public Airport toEntity(
            AirportRequest request
    ) {

        Airport airport = new Airport();

        airport.setAirportCode(
                request.airportCode()
        );

        airport.setAirportName(
                request.airportName()
        );

        airport.setCity(
                request.city()
        );

        airport.setState(
                request.state()
        );

        airport.setCountry(
                request.country()
        );

        airport.setLatitude(
                request.latitude()
        );

        airport.setLongitude(
                request.longitude()
        );

        airport.setActive(
                request.active()
        );

        return airport;
    }

    public AirportResponse toResponse(
            Airport airport
    ) {

        return new AirportResponse(

                airport.getAirportId(),

                airport.getAirportCode(),

                airport.getAirportName(),

                airport.getCity(),

                airport.getState(),

                airport.getCountry(),

                airport.getLatitude(),

                airport.getLongitude(),

                airport.getActive()
        );
    }
}