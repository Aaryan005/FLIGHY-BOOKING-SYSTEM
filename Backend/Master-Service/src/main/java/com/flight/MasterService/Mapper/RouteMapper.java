package com.flight.MasterService.Mapper;

import com.flight.MasterService.DTO.RouteRequest;
import com.flight.MasterService.DTO.RouteResponse;
import com.flight.MasterService.Entity.Airport;
import com.flight.MasterService.Entity.Route;

public class RouteMapper {

    public static Route toEntity(RouteRequest request) {

        Route route = new Route();

        route.setSourceAirportId(
                request.sourceAirportId()
        );

        route.setDestinationAirportId(
                request.destinationAirportId()
        );

        route.setDistance(
                request.distance()
        );

        route.setEstimatedDuration(
                request.estimatedDuration()
        );

        route.setActive(
                request.active()
        );

        return route;
    }

    public static RouteResponse toResponse(
            Route route,
            Airport sourceAirport,
            Airport destinationAirport
    ) {

        return new RouteResponse(

                route.getRouteId(),

                sourceAirport.getAirportId(),
                sourceAirport.getAirportCode(),
                sourceAirport.getAirportName(),

                destinationAirport.getAirportId(),
                destinationAirport.getAirportCode(),
                destinationAirport.getAirportName(),

                route.getDistance(),

                route.getEstimatedDuration(),

                route.getActive()
        );
    }
}