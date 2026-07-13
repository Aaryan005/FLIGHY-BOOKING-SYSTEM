package com.flight.Additionalservice.Service;

import com.flight.Additionalservice.Dto.FareRequest;
import com.flight.Additionalservice.Dto.FareResponse;

public interface FareCalculationService {

    FareResponse calculateFare(FareRequest request);
}