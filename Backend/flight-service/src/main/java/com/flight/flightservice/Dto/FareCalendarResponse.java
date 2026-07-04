package com.flight.flightservice.Dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record FareCalendarResponse(

        Long fareId,

        String sourceAirportCode,
        String destinationAirportCode,

        String sourceCity,
        String destinationCity,

        LocalDate travelDate,

        BigDecimal lowestPrice

) {
}
