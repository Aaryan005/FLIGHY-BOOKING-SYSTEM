package com.flight.flightservice.Service;


import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.FlightStatus;

import java.util.List;

public interface FlightService {

    FlightResponse addFlight(FlightRequest request);

    FlightResponse getFlightById(Long flightId);

    List<FlightResponse> getAllFlights();

    FlightResponse updateFlight(Long flightId, FlightRequest request);

    void deleteFlight(Long flightId);

    List<FlightResponse> searchFlights(String source,
                                       String destination);

    List<FlightResponse> getFlightsByStatus(FlightStatus status);

    FlightResponse getFlightByNumber(String flightNumber);

}
