package com.flight.SeatService.DTO;


import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatStatus;
import com.flight.SeatService.Entity.SeatType;

import java.math.BigDecimal;

public record SeatResponse(

        Long seatId,

        Long flightId,

        String seatNumber,

        SeatType seatType,

        SeatClass seatClass,

        SeatStatus seatStatus,

        BigDecimal seatPrice

) {
}
