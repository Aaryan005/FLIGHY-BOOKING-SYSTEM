package com.flight.SeatService.DTO;


import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatStatus;
import com.flight.SeatService.Entity.SeatType;

public record SeatResponse(

        Long seatId,

        Long flightId,

        String seatNumber,

        SeatType seatType,

        SeatClass seatClass,

        SeatStatus status

) {
}
