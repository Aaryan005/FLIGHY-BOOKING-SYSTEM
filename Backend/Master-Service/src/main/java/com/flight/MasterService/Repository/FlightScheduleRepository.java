package com.flight.MasterService.Repository;

import com.flight.MasterService.Entity.FlightSchedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FlightScheduleRepository
        extends JpaRepository<FlightSchedule, Long> {
    Optional<FlightSchedule> findByFlightNumber(
            String flightNumber);
    boolean existsByFlightNumber(String flightNumber);
}