package com.flight.flightservice.Repository;

import com.flight.flightservice.Entity.Airport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AirportRepository extends JpaRepository<Airport, Long> {

    Optional<Airport> findByAirportCode(String airportCode);

    boolean existsByAirportCode(String airportCode);

}
