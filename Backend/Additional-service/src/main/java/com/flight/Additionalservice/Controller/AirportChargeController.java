package com.flight.Additionalservice.Controller;

import com.flight.Additionalservice.Entity.AirportCharges;
import com.flight.Additionalservice.Service.AirportChargeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/airport-charges")
@RequiredArgsConstructor
public class AirportChargeController {

    private final AirportChargeService airportChargeService;

    @PostMapping
    public ResponseEntity<AirportCharges> addAirportCharge(
            @RequestBody AirportCharges airportCharge) {

        return ResponseEntity.ok(
                airportChargeService.addAirportCharge(
                        airportCharge
                )
        );
    }

    @GetMapping
    public ResponseEntity<List<AirportCharges>>
    getAllAirportCharges() {

        return ResponseEntity.ok(
                airportChargeService.getAllAirportCharges()
        );
    }

    @GetMapping("/{airportCode}")
    public ResponseEntity<AirportCharges>
    getAirportCharge(
            @PathVariable String airportCode) {

        return ResponseEntity.ok(
                airportChargeService.getAirportCharge(
                        airportCode
                )
        );
    }

    @PutMapping("/{airportCode}")
    public ResponseEntity<AirportCharges>
    updateAirportCharge(
            @PathVariable String airportCode,
            @RequestBody AirportCharges airportCharge) {

        return ResponseEntity.ok(
                airportChargeService.updateAirportCharge(
                        airportCode,
                        airportCharge
                )
        );
    }

    @DeleteMapping("/{airportCode}")
    public ResponseEntity<Void>
    deleteAirportCharge(
            @PathVariable String airportCode) {

        airportChargeService.deleteAirportCharge(
                airportCode
        );

        return ResponseEntity.noContent().build();
    }
}