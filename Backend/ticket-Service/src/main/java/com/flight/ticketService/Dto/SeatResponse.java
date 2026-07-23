package com.flight.ticketService.Dto;

public record SeatResponse(

        Long seatId,

        Long flightId,

        String seatNumber

) {
}