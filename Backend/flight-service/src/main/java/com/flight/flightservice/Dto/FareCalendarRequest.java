package com.flight.flightservice.Dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record FareCalendarRequest(

        Long sourceAirportId,
        Long destinationAirportId,
        LocalDate travelDate,
        BigDecimal lowestPrice

) {
}