package com.flight.Additionalservice.Dto;

public record SeatResponse(
        Long seatId,
        String seatNumber,
        SeatClass seatClass
) {
}