package com.example.booking_service.Repository;

import com.example.booking_service.Entity.Booking;
import com.example.booking_service.Entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookingRepository
        extends JpaRepository<Booking, Long> {

    Optional<Booking> findByBookingReference(
            String bookingReference
    );

    List<Booking> findByUserId(
            Long userId
    );

    List<Booking> findByStatus(
            BookingStatus status
    );
}