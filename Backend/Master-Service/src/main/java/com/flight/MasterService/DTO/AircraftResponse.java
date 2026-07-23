package com.flight.MasterService.DTO;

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

) {}
