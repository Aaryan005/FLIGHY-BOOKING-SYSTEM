package com.flight.MasterService.Controller;

import com.flight.MasterService.DTO.AircraftRequest;
import com.flight.MasterService.DTO.AircraftResponse;
import com.flight.MasterService.Service.AircraftService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/aircraft")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AircraftController {

    private final AircraftService aircraftService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AircraftResponse createAircraft(
            @RequestBody AircraftRequest request) {

        return aircraftService.createAircraft(request);
    }

    @GetMapping
    public List<AircraftResponse> getAllAircraft() {

        return aircraftService.getAllAircraft();
    }

    @GetMapping("/{id}")
    public AircraftResponse getAircraftById(
            @PathVariable Long id) {

        return aircraftService.getAircraftById(id);
    }

    @PutMapping("/{id}")
    public AircraftResponse updateAircraft(
            @PathVariable Long id,
            @RequestBody AircraftRequest request) {

        return aircraftService.updateAircraft(id, request);
    }

    @DeleteMapping("/{id}")
    public String deleteAircraft(
            @PathVariable Long id) {

        aircraftService.deleteAircraft(id);

        return "Aircraft deactivated successfully";
    }
}
