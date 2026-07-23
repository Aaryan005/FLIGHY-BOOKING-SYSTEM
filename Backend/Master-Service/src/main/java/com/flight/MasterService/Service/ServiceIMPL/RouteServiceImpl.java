package com.flight.MasterService.Service.ServiceIMPL;

import com.flight.MasterService.DTO.RouteRequest;
import com.flight.MasterService.DTO.RouteResponse;
import com.flight.MasterService.Entity.Airport;
import com.flight.MasterService.Entity.Route;
import com.flight.MasterService.Mapper.RouteMapper;
import com.flight.MasterService.Repository.AirportRepository;
import com.flight.MasterService.Repository.RouteRepository;
import com.flight.MasterService.Service.RouteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RouteServiceImpl implements RouteService {

    private final RouteRepository routeRepository;
    private final AirportRepository airportRepository;

    @Override
    public RouteResponse createRoute(
            RouteRequest request
    ) {

        if (request.sourceAirportId()
                .equals(request.destinationAirportId())) {

            throw new RuntimeException(
                    "Source and destination airport cannot be same"
            );
        }

        if (routeRepository
                .existsBySourceAirportIdAndDestinationAirportId(
                        request.sourceAirportId(),
                        request.destinationAirportId()
                )) {

            throw new RuntimeException(
                    "Route already exists"
            );
        }

        Airport sourceAirport =
                airportRepository.findById(
                                request.sourceAirportId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Source Airport not found"
                                ));

        Airport destinationAirport =
                airportRepository.findById(
                                request.destinationAirportId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Destination Airport not found"
                                ));

        Route route =
                RouteMapper.toEntity(request);

        Route savedRoute =
                routeRepository.save(route);

        return RouteMapper.toResponse(
                savedRoute,
                sourceAirport,
                destinationAirport
        );
    }

    @Override
    public RouteResponse getRouteById(
            Long routeId
    ) {

        Route route =
                routeRepository.findById(routeId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Route not found"
                                ));

        Airport sourceAirport =
                airportRepository.findById(
                                route.getSourceAirportId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Source Airport not found"
                                ));

        Airport destinationAirport =
                airportRepository.findById(
                                route.getDestinationAirportId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Destination Airport not found"
                                ));

        return RouteMapper.toResponse(
                route,
                sourceAirport,
                destinationAirport
        );
    }

    @Override
    public List<RouteResponse> getAllRoutes() {

        return routeRepository.findAll()
                .stream()
                .map(route -> {

                    Airport sourceAirport =
                            airportRepository.findById(
                                            route.getSourceAirportId()
                                    )
                                    .orElseThrow();

                    Airport destinationAirport =
                            airportRepository.findById(
                                            route.getDestinationAirportId()
                                    )
                                    .orElseThrow();

                    return RouteMapper.toResponse(
                            route,
                            sourceAirport,
                            destinationAirport
                    );
                })
                .toList();
    }

    @Override
    public RouteResponse updateRoute(
            Long routeId,
            RouteRequest request
    ) {

        Route route =
                routeRepository.findById(routeId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Route not found"
                                ));

        if (request.sourceAirportId()
                .equals(request.destinationAirportId())) {

            throw new RuntimeException(
                    "Source and destination airport cannot be same"
            );
        }

        Airport sourceAirport =
                airportRepository.findById(
                                request.sourceAirportId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Source Airport not found"
                                ));

        Airport destinationAirport =
                airportRepository.findById(
                                request.destinationAirportId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Destination Airport not found"
                                ));

        route.setSourceAirportId(
                request.sourceAirportId()
        );

        route.setDestinationAirportId(
                request.destinationAirportId()
        );

        route.setDistance(
                request.distance()
        );

        route.setEstimatedDuration(
                request.estimatedDuration()
        );

        route.setActive(
                request.active()
        );

        Route updatedRoute =
                routeRepository.save(route);

        return RouteMapper.toResponse(
                updatedRoute,
                sourceAirport,
                destinationAirport
        );
    }

    @Override
    public void deleteRoute(
            Long routeId
    ) {

        Route route =
                routeRepository.findById(routeId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Route not found"
                                ));

        route.setActive(false);

        routeRepository.save(route);
    }
}