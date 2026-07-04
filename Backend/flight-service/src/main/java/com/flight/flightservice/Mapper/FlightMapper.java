package com.flight.flightservice.Mapper;

import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.Flight;

public class FlightMapper {

    public static Flight toEntity(FlightRequest request) {

        Flight flight = new Flight();

        flight.setFlightNumber(request.flightNumber());
        flight.setAirline(request.airline());
        flight.setDepartureTime(request.departureTime());
        flight.setArrivalTime(request.arrivalTime());
        flight.setPrice(request.price());
        flight.setAvailableSeats(request.availableSeats());
        flight.setTotalSeats(request.totalSeats());
        flight.setStatus(request.status());

        return flight;
    }

    public static FlightResponse toResponse(Flight flight) {

        String duration = null;

        if (flight.getDurationMinutes() != null) {

            long hours = flight.getDurationMinutes() / 60;
            long minutes = flight.getDurationMinutes() % 60;

            duration = hours + "h " + minutes + "m";
        }

        return new FlightResponse(
                flight.getFlightId(),
                flight.getFlightNumber(),
                flight.getAirline(),
                flight.getSourceAirport().getAirportCode(),
                flight.getDestinationAirport().getAirportCode(),
                flight.getSourceAirport().getCity(),
                flight.getDestinationAirport().getCity(),
                flight.getDepartureTime(),
                flight.getArrivalTime(),
                flight.getDurationMinutes(),
                duration,
                flight.getPrice(),
                flight.getAvailableSeats(),
                flight.getTotalSeats(),
                flight.getStatus()
        );
    }
}