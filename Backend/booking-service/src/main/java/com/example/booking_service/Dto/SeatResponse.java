package com.example.booking_service.Dto;

import com.example.booking_service.Entity.SeatClass;
import com.example.booking_service.Entity.SeatStatus;

import java.math.BigDecimal;

public record SeatResponse(

        Long seatId,

        Long flightId,

        String seatNumber,

        String seatType,

        SeatClass seatClass,

        SeatStatus seatStatus,

        BigDecimal seatPrice

) {
}