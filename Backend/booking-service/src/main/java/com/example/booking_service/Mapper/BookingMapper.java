package com.example.booking_service.Mapper;

import com.example.booking_service.Dto.BookingRequest;
import com.example.booking_service.Dto.BookingResponse;
import com.example.booking_service.Dto.PassengerRequest;
import com.example.booking_service.Dto.PassengerResponse;
import com.example.booking_service.Entity.Booking;
import com.example.booking_service.Entity.BookingStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class BookingMapper {

    private final PassengerMapper passengerMapper;

    public Booking toEntity(
            BookingRequest request,
            BigDecimal totalAmount) {

        Booking booking = new Booking();

        booking.setBookingReference(
                "BK" + System.currentTimeMillis());

        booking.setUserId(request.userId());

        booking.setFlightId(request.flightId());

        booking.setSeatIds(
                request.passengers()
                        .stream()
                        .map(PassengerRequest::seatId)
                        .toList()
        );

        booking.setNumberOfPassengers(
                request.passengers().size());

        booking.setTotalAmount(totalAmount);

        booking.setStatus(BookingStatus.PENDING);

        return booking;
    }
}