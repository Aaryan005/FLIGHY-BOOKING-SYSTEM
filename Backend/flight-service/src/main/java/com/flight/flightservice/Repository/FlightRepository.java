package com.flight.flightservice.Repository;

import com.flight.flightservice.Entity.Flight;
import com.flight.flightservice.Entity.FlightStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface FlightRepository
        extends JpaRepository<Flight, Long> {

    boolean existsByScheduleIdAndFlightDate(
            Long scheduleId,
            LocalDate flightDate
    );

    List<Flight> findByScheduleId(
            Long scheduleId
    );

    List<Flight> findByFlightDate(
            LocalDate flightDate
    );

    List<Flight> findBySourceAirportIdAndDestinationAirportId(
            Long sourceAirportId,
            Long destinationAirportId
    );

    List<Flight> findByStatus(
            FlightStatus status
    );

    Optional<Flight> findByFlightNumber(
            String flightNumber
    );

    List<Flight> findBySourceAirportIdAndDestinationAirportIdAndFlightDateAndStatus(
            Long sourceAirportId,
            Long destinationAirportId,
            LocalDate flightDate,
            FlightStatus status
    );
}