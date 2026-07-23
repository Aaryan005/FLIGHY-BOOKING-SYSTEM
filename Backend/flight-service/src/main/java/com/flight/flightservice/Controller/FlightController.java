package com.flight.flightservice.Controller;

import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.FlightStatus;
import com.flight.flightservice.Service.FlightGenerationService;
import com.flight.flightservice.Service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
public class FlightController {

    private final FlightService flightService;
    private final FlightGenerationService flightGenerationService;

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

    @PostMapping("/generate")
    public String generateFlights() {

        flightGenerationService.generateFlights();

        return "Flights generated successfully";
    }

    @PutMapping("/decrease-seats/{flightId}/{count}")
    public void decreaseAvailableSeats(
            @PathVariable Long flightId,
            @PathVariable Integer count) {

        flightService.decreaseAvailableSeats(
                flightId,
                count
        );
    }

    @PutMapping("/increase-seats/{flightId}/{count}")
    public void increaseAvailableSeats(
            @PathVariable Long flightId,
            @PathVariable Integer count) {

        flightService.increaseAvailableSeats(
                flightId,
                count
        );
    }

    @GetMapping("/search")
    public List<FlightResponse> searchFlights(

            @RequestParam Long sourceAirportId,

            @RequestParam Long destinationAirportId,

            @RequestParam LocalDate flightDate

    ) {

        return flightService.searchFlights(
                sourceAirportId,
                destinationAirportId,
                flightDate
        );
    }
}