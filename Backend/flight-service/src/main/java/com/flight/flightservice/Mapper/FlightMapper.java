package com.flight.flightservice.Mapper;

import com.flight.flightservice.Client.MasterServiceClient;
import com.flight.flightservice.Dto.AirportResponse;
import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.Flight;

public class FlightMapper {

    public static Flight toEntity(
            FlightRequest request
    ) {

        Flight flight = new Flight();

        flight.setFlightNumber(
                request.flightNumber()
        );

        flight.setScheduleId(
                request.scheduleId()
        );

        flight.setRouteId(
                request.routeId()
        );

        flight.setAircraftId(
                request.aircraftId()
        );

        flight.setSourceAirportId(
                request.sourceAirportId()
        );

        flight.setDestinationAirportId(
                request.destinationAirportId()
        );

        flight.setDepartureTime(
                request.departureTime()
        );

        flight.setArrivalTime(
                request.arrivalTime()
        );

        flight.setAvailableSeats(
                request.availableSeats()
        );

        flight.setTotalSeats(
                request.totalSeats()
        );

        flight.setStatus(
                request.status()
        );

        return flight;
    }

    public static FlightResponse toResponse(
            Flight flight,
            AirportResponse sourceAirport,
            AirportResponse destinationAirport

    ) {


        return new FlightResponse(

                flight.getFlightId(),
                flight.getFlightNumber(),

                flight.getScheduleId(),
                flight.getRouteId(),
                flight.getAircraftId(),

                flight.getSourceAirportId(),
                flight.getDestinationAirportId(),

                sourceAirport.airportCode(),
                destinationAirport.airportCode(),

                sourceAirport.city(),
                destinationAirport.city(),

                flight.getFlightDate(),

                flight.getDepartureTime(),
                flight.getArrivalTime(),

                flight.getBaseFare(),

                flight.getAvailableSeats(),
                flight.getBookedSeats(),
                flight.getTotalSeats(),

                flight.getStatus(),
                flight.getActive()
        );
    }
}