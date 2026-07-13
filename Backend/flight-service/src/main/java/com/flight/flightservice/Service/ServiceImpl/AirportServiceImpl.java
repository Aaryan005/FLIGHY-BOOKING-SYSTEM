package com.flight.flightservice.Service.ServiceImpl;

import com.flight.flightservice.Dto.AirportRequest;
import com.flight.flightservice.Dto.AirportResponse;
import com.flight.flightservice.Entity.Airport;
import com.flight.flightservice.Exception.AirportDeletionException;
import com.flight.flightservice.Exception.AirportNotFoundException;
import com.flight.flightservice.Mapper.AirportMapper;
import com.flight.flightservice.Repository.AirportRepository;
import com.flight.flightservice.Service.AirportService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AirportServiceImpl implements AirportService {

    private final AirportRepository airportRepository;

    @Override
    public AirportResponse addAirport(AirportRequest request) {

        if (airportRepository.existsByAirportCode(request.airportCode())) {
            throw new RuntimeException("Airport code already exists");
        }

        Airport airport = AirportMapper.toEntity(request);

        Airport savedAirport = airportRepository.save(airport);

        return AirportMapper.toResponse(savedAirport);
    }

    @Override
    public AirportResponse getAirportById(Long airportId) {

        Airport airport = airportRepository.findById(airportId)
                .orElseThrow(() ->
                        new AirportNotFoundException("Airport not found with id: " + airportId));

        return AirportMapper.toResponse(airport);
    }

    @Override
    public List<AirportResponse> getAllAirports() {

        return airportRepository.findAll()
                .stream()
                .map(AirportMapper::toResponse)
                .toList();
    }

    @Override
    public AirportResponse updateAirport(Long airportId,
                                         AirportRequest request) {

        Airport airport = airportRepository.findById(airportId)
                .orElseThrow(() ->
                        new AirportNotFoundException("Airport not found with id: " + airportId));

        airport.setAirportCode(request.airportCode());
        airport.setAirportName(request.airportName());
        airport.setCity(request.city());
        airport.setCountry(request.country());
        airport.setAirportCharge(request.airportCharge());

        Airport updatedAirport = airportRepository.save(airport);

        return AirportMapper.toResponse(updatedAirport);
    }

    @Override
    public void deleteAirport(Long airportId) {

        Airport airport = airportRepository
                .findById(airportId)
                .orElseThrow(() ->
                        new RuntimeException("Airport not found"));

        try {

            airportRepository.delete(airport);

        } catch (Exception e) {

            throw new AirportDeletionException(
                    "Airport cannot be deleted because it is linked with one or more flights."
            );
        }
    }

    @Override
    public AirportResponse getAirportByCode(String airportCode) {

        Airport airport = airportRepository.findByAirportCode(airportCode)
                .orElseThrow(() ->
                        new AirportNotFoundException("Airport not found with code: " + airportCode));

        return AirportMapper.toResponse(airport);
    }
}