package com.flight.MasterService.DTO;

public record AircraftRequest(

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
