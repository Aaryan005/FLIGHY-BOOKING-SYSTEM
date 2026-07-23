package com.flight.MasterService.Controller;

import com.flight.MasterService.DTO.RouteRequest;
import com.flight.MasterService.DTO.RouteResponse;
import com.flight.MasterService.Service.RouteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/routes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class RouteController {

    private final RouteService routeService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RouteResponse createRoute(
            @RequestBody RouteRequest request) {

        return routeService.createRoute(request);
    }

    @GetMapping
    public List<RouteResponse> getAllRoutes() {

        return routeService.getAllRoutes();
    }

    @GetMapping("/{id}")
    public RouteResponse getRouteById(
            @PathVariable Long id) {

        return routeService.getRouteById(id);
    }

    @PutMapping("/{id}")
    public RouteResponse updateRoute(
            @PathVariable Long id,
            @RequestBody RouteRequest request) {

        return routeService.updateRoute(id, request);
    }

    @DeleteMapping("/{id}")
    public String deleteRoute(
            @PathVariable Long id) {

        routeService.deleteRoute(id);

        return "Route deleted successfully";
    }
}
