package com.example.booking_service.Dto;

import com.example.booking_service.Entity.SeatClass;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record BookingRequest(

        @NotNull(message = "User ID is required")
        Long userId,

        @NotNull(message = "Flight ID is required")
        Long flightId,

        SeatClass seatClass,

        @Min(value = 1, message = "At least one passenger is required")
        Integer numberOfPassengers,

        @Valid
        @NotEmpty(message = "Passenger list cannot be empty")
        List<PassengerRequest> passengers,

        @Valid
        @NotEmpty(message = "Service Id cannot be empty")
        List<Long> serviceIds

) {
}