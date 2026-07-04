package com.flight.flightservice.Repository;

import com.flight.flightservice.Entity.Flight;
import com.flight.flightservice.Entity.FlightStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    Optional<Flight> findByFlightNumber(String flightNumber);

    List<Flight> findByStatus(FlightStatus status);

    List<Flight> findBySourceAirport_CityAndDestinationAirport_City(
            String source,
            String destination
    );
}