package com.flight.flightservice.Service.ServiceImpl;

import com.flight.flightservice.Dto.FareCalendarRequest;
import com.flight.flightservice.Dto.FareCalendarResponse;
import com.flight.flightservice.Entity.Airport;
import com.flight.flightservice.Entity.FareCalendar;
import com.flight.flightservice.Exception.AirportNotFoundException;
import com.flight.flightservice.Exception.FareCalendarNotFoundException;
import com.flight.flightservice.Mapper.FareCalendarMapper;
import com.flight.flightservice.Repository.AirportRepository;
import com.flight.flightservice.Repository.FareCalendarRepository;
import com.flight.flightservice.Service.FareCalendarService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FareCalendarServiceImpl implements FareCalendarService {

    private final FareCalendarRepository fareCalendarRepository;
    private final AirportRepository airportRepository;

    @Override
    public FareCalendarResponse addFare(FareCalendarRequest request) {

        Airport sourceAirport = airportRepository
                .findById(request.sourceAirportId())
                .orElseThrow(() ->
                        new AirportNotFoundException("Source airport not found"));

        Airport destinationAirport = airportRepository
                .findById(request.destinationAirportId())
                .orElseThrow(() ->
                        new AirportNotFoundException("Destination airport not found"));

        FareCalendar fareCalendar =
                FareCalendarMapper.toEntity(request);

        fareCalendar.setSourceAirport(sourceAirport);
        fareCalendar.setDestinationAirport(destinationAirport);

        FareCalendar savedFare =
                fareCalendarRepository.save(fareCalendar);

        return FareCalendarMapper.toResponse(savedFare);
    }

    @Override
    public FareCalendarResponse getFareById(Long fareId) {

        FareCalendar fareCalendar = fareCalendarRepository
                .findById(fareId)
                .orElseThrow(() ->
                        new FareCalendarNotFoundException("Fare not found"));

        return FareCalendarMapper.toResponse(fareCalendar);
    }

    @Override
    public List<FareCalendarResponse> getAllFares() {

        return fareCalendarRepository.findAll()
                .stream()
                .map(FareCalendarMapper::toResponse)
                .toList();
    }

    @Override
    public void deleteFare(Long fareId) {

        FareCalendar fareCalendar = fareCalendarRepository
                .findById(fareId)
                .orElseThrow(() ->
                        new FareCalendarNotFoundException("Fare not found"));

        fareCalendarRepository.delete(fareCalendar);
    }

    @Override
    public List<FareCalendarResponse> searchFareCalendar(
            String sourceCode,
            String destinationCode) {

        return fareCalendarRepository
                .findBySourceAirport_AirportCodeAndDestinationAirport_AirportCode(
                        sourceCode,
                        destinationCode
                )
                .stream()
                .map(FareCalendarMapper::toResponse)
                .toList();
    }
}