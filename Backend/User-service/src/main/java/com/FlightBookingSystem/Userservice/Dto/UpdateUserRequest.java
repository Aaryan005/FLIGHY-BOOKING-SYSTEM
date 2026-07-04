package com.FlightBookingSystem.Userservice.Dto;

import com.FlightBookingSystem.Userservice.Entity.Gender;


public record UpdateUserRequest(

        String firstname,
        String lastname,
        String phone,
        Integer age,
        Gender gender

) {
}
