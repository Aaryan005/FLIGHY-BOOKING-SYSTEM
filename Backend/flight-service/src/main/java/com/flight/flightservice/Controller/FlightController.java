package com.flight.flightservice.Controller;

import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.FlightStatus;
import com.flight.flightservice.Service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
public class FlightController {

    private final FlightService flightService;

    @PostMapping
    public FlightResponse addFlight(
            @RequestBody FlightRequest request) {

        return flightService.addFlight(request);
    }

    @GetMapping("/{flightId}")
    public FlightResponse getFlightById(
            @PathVariable Long flightId) {

        return flightService.getFlightById(flightId);
    }

    @GetMapping
    public List<FlightResponse> getAllFlights() {

        return flightService.getAllFlights();
    }

    @PutMapping("/{flightId}")
    public FlightResponse updateFlight(
            @PathVariable Long flightId,
            @RequestBody FlightRequest request) {

        return flightService.updateFlight(flightId, request);
    }

    @DeleteMapping("/{flightId}")
    public void deleteFlight(
            @PathVariable Long flightId) {

        flightService.deleteFlight(flightId);
    }

    @GetMapping("/number/{flightNumber}")
    public FlightResponse getFlightByNumber(
            @PathVariable String flightNumber) {

        return flightService.getFlightByNumber(flightNumber);
    }

    @GetMapping("/status/{status}")
    public List<FlightResponse> getFlightsByStatus(
            @PathVariable FlightStatus status) {

        return flightService.getFlightsByStatus(status);
    }

    @GetMapping("/search")
    public List<FlightResponse> searchFlights(
            @RequestParam String source,
            @RequestParam String destination) {

        return flightService.searchFlights(
                source,
                destination
        );
    }
}