package com.flight.Additionalservice.Dto;

import java.math.BigDecimal;

public record SeatResponse(
        Long seatId,
        String seatNumber,
        SeatClass seatClass,
        BigDecimal seatPrice
) {
}