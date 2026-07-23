package com.flight.MasterService.Service;

import com.flight.MasterService.DTO.AirportDistanceResponse;
import com.flight.MasterService.DTO.AirportRequest;
import com.flight.MasterService.DTO.AirportResponse;

import java.util.List;

public interface AirportService {

    AirportResponse createAirport(
            AirportRequest request
    );

    AirportResponse getAirportById(
            Long airportId
    );

    List<AirportResponse> getAllAirports();

    AirportResponse updateAirport(
            Long airportId,
            AirportRequest request
    );

    void deleteAirport(
            Long airportId
    );

    List<AirportResponse> searchAirports(
            String keyword
    );

    List<AirportDistanceResponse> getNearbyAirports(
            Long airportId
    );
}