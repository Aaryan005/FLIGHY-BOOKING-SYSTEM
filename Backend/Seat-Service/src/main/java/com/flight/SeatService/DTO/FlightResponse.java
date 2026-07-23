package com.flight.SeatService.DTO;

public record FlightResponse(

        Long flightId,
        String flightNumber,
        Long scheduleId,
        Long routeId,
        Long aircraftId,
        Integer totalSeats,
        Integer availableSeats

) {
}