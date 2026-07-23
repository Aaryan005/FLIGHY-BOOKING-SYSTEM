package com.flight.MasterService.Service.ServiceIMPL;

import com.flight.MasterService.DTO.AirportDistanceResponse;
import com.flight.MasterService.DTO.AirportRequest;
import com.flight.MasterService.DTO.AirportResponse;
import com.flight.MasterService.Entity.Airport;
import com.flight.MasterService.Mapper.AirportMapper;
import com.flight.MasterService.Repository.AirportRepository;
import com.flight.MasterService.Service.AirportService;
import com.flight.MasterService.Util.DistanceUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AirportServiceImpl
        implements AirportService {

    private final AirportRepository airportRepository;
    private final AirportMapper airportMapper;

    @Override
    public AirportResponse createAirport(
            AirportRequest request
    ) {

        Airport airport =
                airportMapper.toEntity(request);

        Airport savedAirport =
                airportRepository.save(airport);

        return airportMapper.toResponse(
                savedAirport
        );
    }

    @Override
    public AirportResponse getAirportById(
            Long airportId
    ) {

        Airport airport =
                airportRepository.findById(airportId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Airport not found"
                                ));

        return airportMapper.toResponse(
                airport
        );
    }

    @Override
    public List<AirportResponse> getAllAirports() {

        return airportRepository.findAll()
                .stream()
                .map(airportMapper::toResponse)
                .toList();
    }

    @Override
    public AirportResponse updateAirport(
            Long airportId,
            AirportRequest request
    ) {

        Airport airport =
                airportRepository.findById(airportId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Airport not found"
                                ));

        airport.setAirportCode(
                request.airportCode()
        );

        airport.setAirportName(
                request.airportName()
        );

        airport.setCity(
                request.city()
        );

        airport.setState(
                request.state()
        );

        airport.setCountry(
                request.country()
        );

        airport.setLatitude(
                request.latitude()
        );

        airport.setLongitude(
                request.longitude()
        );

        airport.setActive(
                request.active()
        );

        Airport updatedAirport =
                airportRepository.save(airport);

        return airportMapper.toResponse(
                updatedAirport
        );
    }

    @Override
    public void deleteAirport(
            Long airportId
    ) {

        Airport airport =
                airportRepository.findById(airportId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Airport not found"
                                ));

        airport.setActive(false);

        airportRepository.save(airport);
    }

    @Override
    public List<AirportResponse> searchAirports(
            String keyword
    ) {

        return airportRepository.findAll()
                .stream()
                .filter(a ->

                        a.getAirportName()
                                .toLowerCase()
                                .contains(keyword.toLowerCase())

                                ||

                                a.getAirportCode()
                                        .toLowerCase()
                                        .contains(keyword.toLowerCase())

                                ||

                                a.getCity()
                                        .toLowerCase()
                                        .contains(keyword.toLowerCase())
                )
                .map(airportMapper::toResponse)
                .toList();
    }

    @Override
    public List<AirportDistanceResponse>
    getNearbyAirports(
            Long airportId
    ) {

        Airport sourceAirport =
                airportRepository.findById(airportId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Airport not found"
                                ));

        return airportRepository
                .findAll()
                .stream()
                .filter(a ->
                        !a.getAirportId()
                                .equals(airportId)
                )
                .map(a -> {

                    double distance =
                            DistanceUtil.calculateDistance(
                                    sourceAirport.getLatitude(),
                                    sourceAirport.getLongitude(),
                                    a.getLatitude(),
                                    a.getLongitude()
                            );

                    return new AirportDistanceResponse(
                            a.getAirportId(),
                            a.getAirportCode(),
                            a.getAirportName(),
                            distance
                    );
                })
                .sorted(
                        Comparator.comparing(
                                AirportDistanceResponse::distanceKm
                        )
                )
                .limit(5)
                .toList();
    }
}