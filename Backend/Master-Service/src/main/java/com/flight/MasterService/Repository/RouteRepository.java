package com.flight.MasterService.Repository;

import com.flight.MasterService.Entity.Route;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RouteRepository extends JpaRepository<Route, Long> {

    boolean existsBySourceAirportIdAndDestinationAirportId(
            Long sourceAirportId,
            Long destinationAirportId
    );
}
