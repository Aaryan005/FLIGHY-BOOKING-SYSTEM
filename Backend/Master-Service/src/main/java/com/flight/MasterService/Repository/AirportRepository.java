package com.flight.MasterService.Repository;


import com.flight.MasterService.Entity.Airport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface AirportRepository
        extends JpaRepository<Airport, Long> {

    List<Airport> findByCityContainingIgnoreCase(
            String city
    );

    List<Airport> findByAirportNameContainingIgnoreCase(
            String airportName
    );

    List<Airport> findByAirportCodeContainingIgnoreCase(
            String airportCode
    );
}