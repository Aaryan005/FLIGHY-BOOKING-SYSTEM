package com.example.booking_service.Dto;


public record SeatReleaseRequest(

        Long bookingId,

        Long seatId

) {
}