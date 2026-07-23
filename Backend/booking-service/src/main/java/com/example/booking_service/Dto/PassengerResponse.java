package com.example.booking_service.Dto;

import com.example.booking_service.Entity.Gender;

public record PassengerResponse(

        Long passengerId,
        String firstName,
        String lastName,
        Integer age,
        Gender gender,
        Long seatId,
        String seatNumber

) {
}