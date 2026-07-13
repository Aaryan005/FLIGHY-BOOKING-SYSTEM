package com.example.booking_service.Dto;

import com.example.booking_service.Entity.Gender;

public record UserResponse(

        Long id,

        String firstname,

        String lastname,

        String email,

        String phone,

        Integer age,

        Gender gender

) {
}