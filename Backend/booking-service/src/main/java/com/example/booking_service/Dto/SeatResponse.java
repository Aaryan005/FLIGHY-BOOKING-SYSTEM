package com.example.booking_service.Dto;

import com.example.booking_service.Entity.SeatClass;
import com.example.booking_service.Entity.SeatStatus;

public record SeatResponse(

        Long seatId,

        Long flightId,

        Long seatNumber,

        String seatType,

        SeatClass seatClass,

        SeatStatus status

) {
}