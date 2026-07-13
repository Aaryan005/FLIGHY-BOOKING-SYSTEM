package com.example.booking_service.Service;

import com.example.booking_service.Dto.BookingRequest;
import com.example.booking_service.Dto.BookingResponse;

import java.util.List;

public interface BookingService {

    BookingResponse createBooking(
            BookingRequest request
    );

    BookingResponse getBookingById(
            Long bookingId
    );

    List<BookingResponse> getAllBookings();

    List<BookingResponse> getBookingsByUserId(
            Long userId
    );

    BookingResponse cancelBooking(
            Long bookingId
    );

    BookingResponse getBookingByReference(
            String bookingReference
    );
}