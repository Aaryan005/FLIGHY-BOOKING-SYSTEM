package com.flight.SeatService.Repository;


import com.flight.SeatService.Entity.SeatReservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SeatReservationRepository
        extends JpaRepository<SeatReservation, Long> {

    Optional<SeatReservation> findByBookingIdAndSeatId(
            Long bookingId,
            Long seatId
    );

    List<SeatReservation>
    findByBookingId(
            Long bookingId
    );
}