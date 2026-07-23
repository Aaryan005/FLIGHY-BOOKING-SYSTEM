package com.FlightBookingSystem.Userservice.Dto;

import com.FlightBookingSystem.Userservice.Entity.Gender;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UserResponse(

        Long id,

        String firstname,

        String lastname,

        String email,

        String phone,

        Integer age,

        Gender gender,

        String profileImage
){

}
