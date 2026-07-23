package com.flight.MasterService.Service;

import com.flight.MasterService.DTO.RouteRequest;
import com.flight.MasterService.DTO.RouteResponse;

import java.util.List;

public interface RouteService {

    RouteResponse createRoute(
            RouteRequest request
    );

    RouteResponse getRouteById(
            Long routeId
    );

    List<RouteResponse> getAllRoutes();

    RouteResponse updateRoute(
            Long routeId,
            RouteRequest request
    );

    void deleteRoute(
            Long routeId
    );
}