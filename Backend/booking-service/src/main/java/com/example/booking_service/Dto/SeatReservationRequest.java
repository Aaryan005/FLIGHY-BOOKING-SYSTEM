package com.example.booking_service.Dto;

public record SeatReservationRequest(

        Long bookingId,

        Long flightId,

        Long seatId

) {
}