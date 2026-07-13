package com.example.booking_service.Mapper;

import com.example.booking_service.Dto.BookingRequest;
import com.example.booking_service.Dto.BookingResponse;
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

        booking.setNumberOfPassengers(
                request.passengers().size());

        booking.setTotalAmount(totalAmount);

        booking.setStatus(BookingStatus.PENDING);

        return booking;
    }

    public BookingResponse toResponse(Booking booking) {

        List<PassengerResponse> passengers =
                booking.getPassengers()
                        .stream()
                        .map(passengerMapper::toResponse)
                        .toList();

        return new BookingResponse(
                booking.getBookingId(),
                booking.getBookingReference(),
                booking.getUserId(),
                booking.getFlightId(),
                booking.getNumberOfPassengers(),
                booking.getBookingDate(),
                booking.getBaseFare(),
                booking.getGstAmount(),
                booking.getTotalAmount(),
                booking.getStatus(),
                passengers,
                booking.getCreatedAt(),
                booking.getUpdatedAt()
        );
    }
}