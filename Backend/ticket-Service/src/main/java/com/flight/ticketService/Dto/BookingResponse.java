package com.flight.ticketService.Dto;

import java.math.BigDecimal;
import java.util.List;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record BookingResponse(

        Long bookingId,

        String bookingReference,

        Long userId,

        Long flightId,

        String flightNumber,

        String sourceCity,

        String destinationCity,

        LocalDate flightDate,

        List<Long> seatIds,

        Integer numberOfPassengers,

        LocalDateTime bookingDate,

        BigDecimal baseFare,

        BigDecimal gstAmount,

        BigDecimal totalAmount,

        String status,

        List<PassengerResponse> passengers,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
