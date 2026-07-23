package com.flight.flightservice.Client;

import com.flight.flightservice.Dto.AircraftResponse;
import com.flight.flightservice.Dto.AirportResponse;
import com.flight.flightservice.Dto.RouteResponse;
import com.flight.flightservice.Dto.ScheduleResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@FeignClient(name = "master-service",
url = "http://localhost:8087")
public interface MasterServiceClient {

    @GetMapping("/api/schedules")
    List<ScheduleResponse> getAllSchedules();

    @GetMapping("/api/routes/{id}")
    RouteResponse getRouteById(
            @PathVariable Long id
    );

    @GetMapping("/api/aircraft/{id}")
    AircraftResponse getAircraftById(
            @PathVariable Long id
    );

    @GetMapping("/api/schedules/{id}")
    ScheduleResponse getScheduleById(
            @PathVariable Long id

    );

    @GetMapping("/api/airports/{id}")
    AirportResponse getAirportById(
@PathVariable Long id
    );


}