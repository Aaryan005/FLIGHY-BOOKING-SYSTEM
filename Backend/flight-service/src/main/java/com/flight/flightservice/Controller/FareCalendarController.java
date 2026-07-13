package com.flight.flightservice.Controller;

import com.flight.flightservice.Dto.FareCalendarRequest;
import com.flight.flightservice.Dto.FareCalendarResponse;
import com.flight.flightservice.Service.FareCalendarService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/fares")
@RequiredArgsConstructor
public class FareCalendarController {

    private final FareCalendarService fareCalendarService;

    @PostMapping
    public FareCalendarResponse addFare(
            @RequestBody FareCalendarRequest request) {

        return fareCalendarService.addFare(request);
    }

    @GetMapping("/{fareId}")
    public FareCalendarResponse getFareById(
            @PathVariable Long fareId) {

        return fareCalendarService.getFareById(fareId);
    }

    @GetMapping
    public List<FareCalendarResponse> getAllFares() {

        return fareCalendarService.getAllFares();
    }

    @DeleteMapping("/{fareId}")
    public void deleteFare(
            @PathVariable Long fareId) {

        fareCalendarService.deleteFare(fareId);
    }

    @GetMapping("/search")
    public List<FareCalendarResponse> searchFareCalendar(
            @RequestParam String sourceCode,
            @RequestParam String destinationCode) {

        return fareCalendarService.searchFareCalendar(
                sourceCode,
                destinationCode
        );
    }
}