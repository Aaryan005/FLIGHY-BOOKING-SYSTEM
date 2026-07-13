package com.flight.SeatService.DTO;


import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record SeatRequest(

        @NotNull(message = "Flight ID is required")
        Long flightId,

        @NotNull(message = "Economy seats are required")
        @Min(value = 0)
        Integer economySeats,

        @NotNull(message = "Premium Economy seats are required")
        @Min(value = 0)
        Integer premiumEconomySeats,

        @NotNull(message = "Business seats are required")
        @Min(value = 0)
        Integer businessSeats,

        @NotNull(message = "First Class seats are required")
        @Min(value = 0)
        Integer firstClassSeats

) {
}