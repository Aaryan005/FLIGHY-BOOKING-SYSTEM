package com.example.booking_service.Dto;

import java.util.List;

public record FareRequest(

        Long flightId,

        Long seatId,

        List<Long> serviceIds

) {
}
