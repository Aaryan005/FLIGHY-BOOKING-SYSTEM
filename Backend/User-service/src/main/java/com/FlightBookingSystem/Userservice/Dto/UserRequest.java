package com.FlightBookingSystem.Userservice.Dto;

import com.FlightBookingSystem.Userservice.Entity.Gender;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UserRequest(

        @NotBlank(message = "First name is required")
        String firstname,

        @NotBlank(message = "Last name is required")
        String lastname,

        @Email(message = "Invalid email format")
        @NotBlank(message = "Email is required")
        String email,

        @NotBlank(message = "Password is required")
        String password,

        @NotBlank(message = "Phone number is required")
        String phone,

        @Min(value = 18, message = "Age must be at least 18")
        Integer age,

        @NotNull(message = "Gender is required")
        Gender gender,

        String profileImage

) {
}
