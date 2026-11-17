
package com.flight.MasterService.Controller;

import com.flight.MasterService.DTO.AirportDistanceResponse;
import com.flight.MasterService.DTO.AirportRequest;
import com.flight.MasterService.DTO.AirportResponse;
import com.flight.MasterService.Service.AirportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/airports")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AirportController {

    private final AirportService airportService;

    @PostMapping
    public AirportResponse createAirport(
            @RequestBody AirportRequest request) {

        return airportService.createAirport(
                request
        );
    }

    @GetMapping
    public List<AirportResponse> getAllAirports() {

        return airportService.getAllAirports();
    }

    @GetMapping("/{id}")
    public AirportResponse getAirportById(
            @PathVariable Long id) {

        return airportService.getAirportById(id);
    }

    @GetMapping("/search")
    public List<AirportResponse> searchAirports(
            @RequestParam String keyword) {

        return airportService.searchAirports(
                keyword
        );
    }

    @GetMapping("/nearby/{id}")
    public List<AirportDistanceResponse>
    getNearbyAirports(
            @PathVariable Long id) {

        return airportService.getNearbyAirports(
                id
        );
    }
    @PutMapping("/{id}")
    public AirportResponse updateAirport(
            @PathVariable Long id,
            @RequestBody AirportRequest request) {

        return airportService.updateAirport(
                id,
                request
        );
    }

    @DeleteMapping("/{id}")
    public void deleteAirport(
            @PathVariable Long id) {

        airportService.deleteAirport(id);
    }
}