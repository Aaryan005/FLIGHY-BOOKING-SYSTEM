package com.flight.MasterService.Repository;

import com.flight.MasterService.Entity.Aircraft;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AircraftRepository
        extends JpaRepository<Aircraft, Long> {

    Optional<Aircraft>  findByAircraftCode(String aircraftCode);

    boolean existsByAircraftCode(String aircraftCode);
}
