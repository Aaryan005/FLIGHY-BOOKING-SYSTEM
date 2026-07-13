package com.flight.flightservice.Controller;

import com.flight.flightservice.Dto.AirportRequest;
import com.flight.flightservice.Dto.AirportResponse;
import com.flight.flightservice.Service.AirportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/airports")
@RequiredArgsConstructor
public class AirportController {

    private final AirportService airportService;

    @PostMapping
    public AirportResponse addAirport(
         @RequestBody AirportRequest request) {

        return airportService.addAirport(request);

    }
        @GetMapping("/{airportId}")
        public AirportResponse getAirportById(
                @PathVariable Long airportId) {

            return airportService.getAirportById(airportId);
        }

        @GetMapping
                public List<AirportResponse> getAllAirports() {

            return airportService.getAllAirports();
        }

    @PutMapping("/{airportId}")
        public AirportResponse updateAirport(
                           @PathVariable Long airportId,
                @RequestBody AirportRequest request) {

            return airportService.updateAirport(
                    airportId,
                    request
            );
        }

        @DeleteMapping("/{airportId}")
        public void deleteAirport(
                @PathVariable Long airportId) {

            airportService.deleteAirport(airportId);
        }

        @GetMapping("/code/{airportCode}")
        public AirportResponse getAirportByCode(
                @PathVariable String airportCode) {

            return airportService.getAirportByCode(airportCode);
        }
}