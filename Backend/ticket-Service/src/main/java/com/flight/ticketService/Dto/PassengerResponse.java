package com.flight.ticketService.Dto;


public record PassengerResponse(

        Long passengerId,

        String firstName,

        String lastName,

        Integer age,

        String gender,

        Long seatId

) {
}