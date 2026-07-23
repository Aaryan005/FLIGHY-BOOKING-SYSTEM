package com.flight.MasterService.DTO;



public record FlightScheduleRequest(

        String flightNumber,
        Long routeId,
        Long aircraftId,
        String departureTime,
        String arrivalTime,
        String operatingDays,
        Boolean active

) {
}