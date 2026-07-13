package com.example.booking_service.Repository;

import com.example.booking_service.Entity.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PassengerRepository
        extends JpaRepository<Passenger, Long> {

    List<Passenger> findByBookingBookingId(
            Long bookingId
    );
}