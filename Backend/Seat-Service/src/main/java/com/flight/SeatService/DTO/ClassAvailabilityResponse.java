package com.flight.SeatService.DTO;

import com.flight.SeatService.Entity.SeatClass;

public record ClassAvailabilityResponse(

        SeatClass seatClass,

        Integer totalSeats,

        Integer availableSeats

) {
}