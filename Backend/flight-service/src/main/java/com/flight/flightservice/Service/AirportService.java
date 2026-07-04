package com.flight.flightservice.Service;

import com.flight.flightservice.Dto.AirportRequest;
import com.flight.flightservice.Dto.AirportResponse;

import java.util.List;

public interface AirportService {

    AirportResponse addAirport(AirportRequest request);

    AirportResponse getAirportById(Long airportId);

    List<AirportResponse> getAllAirports();

    AirportResponse updateAirport(Long airportId,
                                  AirportRequest request);

    void deleteAirport(Long airportId);

    AirportResponse getAirportByCode(String airportCode);
}