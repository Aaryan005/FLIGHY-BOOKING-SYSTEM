package com.example.booking_service.Dto;

import java.math.BigDecimal;

public record FareResponse(

        BigDecimal baseFare,

        BigDecimal sourceAirportCharge,

        BigDecimal destinationAirportCharge,

        BigDecimal additionalServicesCharge,

        BigDecimal gst,

        BigDecimal totalFare

) {
}