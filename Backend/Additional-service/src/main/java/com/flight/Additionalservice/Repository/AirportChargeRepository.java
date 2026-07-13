package com.flight.Additionalservice.Repository;

import com.flight.Additionalservice.Entity.AirportCharges;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AirportChargeRepository
        extends JpaRepository<AirportCharges, Long> {

    Optional<AirportCharges>
    findByAirportCode(String airportCode);
}
