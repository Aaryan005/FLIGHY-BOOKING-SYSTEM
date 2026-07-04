package com.flight.flightservice.Service;

import com.flight.flightservice.Dto.FareCalendarRequest;
import com.flight.flightservice.Dto.FareCalendarResponse;

import java.util.List;

public interface FareCalendarService {

    FareCalendarResponse addFare(
            FareCalendarRequest request);

    FareCalendarResponse getFareById(Long fareId);

    List<FareCalendarResponse> getAllFares();

    void deleteFare(Long fareId);

    List<FareCalendarResponse> searchFareCalendar(
            String sourceCode,
            String destinationCode);
}