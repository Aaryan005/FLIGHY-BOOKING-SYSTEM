package com.flight.SeatService.Repository;

import com.flight.SeatService.Entity.Seat;
import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SeatRepository
        extends JpaRepository<Seat,Long> {

    List<Seat> findByFlightId(Long flightId);

    List<Seat> findByFlightIdAndSeatStatus(
            Long flightId,
            SeatStatus status
    );

    Optional<Seat> findByFlightIdAndSeatNumber(
            Long flightId,
            String seatNumber
    );

    boolean existsByFlightId(Long flightId);

    List<Seat> findByFlightIdAndSeatClassAndSeatStatus(
            Long flightId,
            SeatClass seatClass,
            SeatStatus seatStatus
    );

    List<Seat> findByFlightIdAndSeatClass(
            Long flightId,
            SeatClass seatClass
    );

}