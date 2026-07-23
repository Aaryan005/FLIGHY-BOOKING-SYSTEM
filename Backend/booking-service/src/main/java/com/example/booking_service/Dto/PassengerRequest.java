package com.example.booking_service.Dto;

import com.example.booking_service.Entity.Gender;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record PassengerRequest(

        @NotBlank(message = "First name is required")
        String firstName,

        @NotBlank(message = "Last name is required")
        String lastName,

        @NotNull(message = "Age is required")
        @Min(value = 1, message = "Age must be greater than 0")
        Integer age,

        @NotNull(message = "Gender is required")
        Gender gender,


        @NotNull(message = "Seat ID is required")
        Long seatId,


        String seatNumber

) {
}