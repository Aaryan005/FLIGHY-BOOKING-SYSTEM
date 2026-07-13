package com.example.booking_service.Dto;

import com.example.booking_service.Entity.BookingStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record BookingResponse(

        Long bookingId,
        String bookingReference,
        Long userId,
        Long flightId,
        Integer numberOfPassengers,
        LocalDateTime bookingDate,
        BigDecimal baseFare,
        BigDecimal gstAmount,
        BigDecimal totalAmount,
        BookingStatus status,
        List<PassengerResponse> passengers,
        LocalDateTime createdAt,
        LocalDateTime updatedAt

) {
}