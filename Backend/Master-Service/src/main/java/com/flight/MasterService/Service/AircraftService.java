package com.flight.MasterService.Service;


import com.flight.MasterService.DTO.AircraftRequest;
import com.flight.MasterService.DTO.AircraftResponse;

import java.util.List;

public interface AircraftService {

    AircraftResponse createAircraft(AircraftRequest request);

    List<AircraftResponse> getAllAircraft();

    AircraftResponse getAircraftById(Long aircraftId);

    AircraftResponse updateAircraft(Long aircraftId,
                                    AircraftRequest request);

    void deleteAircraft(Long aircraftId);
}