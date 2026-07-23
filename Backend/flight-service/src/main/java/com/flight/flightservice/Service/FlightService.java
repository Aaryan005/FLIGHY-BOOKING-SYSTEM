package com.flight.flightservice.Service;


import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.FlightStatus;

import java.time.LocalDate;
import java.util.List;

public interface FlightService {

    FlightResponse addFlight(FlightRequest request);

    FlightResponse getFlightById(Long flightId);

    List<FlightResponse> getAllFlights();

    FlightResponse updateFlight(Long flightId, FlightRequest request);

    void deleteFlight(Long flightId);

    List<FlightResponse> searchFlights(
            Long sourceAirportId,
            Long destinationAirportId,
            LocalDate flightDate
    );

    List<FlightResponse> getFlightsByStatus(FlightStatus status);

    FlightResponse getFlightByNumber(String flightNumber);

    void decreaseAvailableSeats(
            Long flightId,
            Integer count
    );

    void increaseAvailableSeats(
            Long flightId,
            Integer count);

}
