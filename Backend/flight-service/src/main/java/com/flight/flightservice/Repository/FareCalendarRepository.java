package com.flight.flightservice.Repository;

import com.flight.flightservice.Entity.FareCalendar;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FareCalendarRepository
        extends JpaRepository<FareCalendar, Long> {

    List<FareCalendar>
    findBySourceAirport_AirportCodeAndDestinationAirport_AirportCode(
            String sourceCode,
            String destinationCode
    );
}