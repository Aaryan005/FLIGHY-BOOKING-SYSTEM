package com.flight.flightservice.Dto;

public record AircraftResponse(

        Long aircraftId,
        String aircraftCode,
        String model,
        Integer totalSeats,
        Integer firstClassSeats,
        Integer businessSeats,
        Integer premiumEconomySeats,
        Integer economySeats,
        String seatLayout,
        Boolean active

) {
}