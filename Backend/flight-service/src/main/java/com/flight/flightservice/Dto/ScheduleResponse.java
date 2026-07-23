package com.flight.flightservice.Dto;

public record ScheduleResponse(

        Long scheduleId,

        String flightNumber,

        Long routeId,

        String sourceAirportCode,
        String destinationAirportCode,

        Long aircraftId,
        String aircraftCode,
        String aircraftModel,

        String departureTime,

        String arrivalTime,

        String operatingDays,

        Boolean active

) {}