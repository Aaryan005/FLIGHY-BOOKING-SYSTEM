package com.flight.SeatService.Controller;



import com.flight.SeatService.DTO.*;
import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Service.SeatGenerationService;
import com.flight.SeatService.Service.SeatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/seats")
@RequiredArgsConstructor
public class SeatController {

    private final SeatService seatService;
    private final SeatGenerationService seatGenerationService;

    @PostMapping("/create")
    public String createSeatsForFlight(
            @Valid @RequestBody SeatRequest request) {

        return seatService.createSeatsForFlight(request);
    }

    @GetMapping("/flight/{flightId}")
    public List<SeatResponse> getSeatsByFlight(
            @PathVariable Long flightId) {

        return seatService.getSeatsByFlight(flightId);
    }

    @GetMapping("/available/{flightId}")
    public List<SeatResponse> getAvailableSeats(
            @PathVariable Long flightId) {

        return seatService.getAvailableSeats(flightId);
    }

    @GetMapping("/{seatId}")
    public SeatResponse getSeatDetails(
            @PathVariable Long seatId) {

        return seatService.getSeatDetails(seatId);
    }

    @PostMapping("/reserve")
    public SeatResponse reserveSeat(
            @Valid @RequestBody SeatReservationRequest request) {

        return seatService.reserveSeat(request);
    }

    @PostMapping("/release")
    public SeatResponse releaseSeat(
            @Valid @RequestBody SeatReleaseRequest request) {

        return seatService.releaseSeat(request);
    }

    @GetMapping("/flight/{flightId}/class/{seatClass}")
    public List<SeatResponse> getAvailableSeatsByClass(

            @PathVariable Long flightId,

            @PathVariable SeatClass seatClass
    ) {

        return seatService.getAvailableSeatsByClass(
                flightId,
                seatClass
        );
    }

    @GetMapping("/summary/{flightId}")
    public SeatClassSummaryResponse getSeatClassSummary(
            @PathVariable Long flightId) {

        return seatService.getSeatClassSummary(
                flightId
        );
    }


    @PutMapping("/{seatId}/confirm")
    public SeatResponse confirmSeatBooking(
            @PathVariable Long seatId
    ) {

        return seatService
                .confirmSeatBooking(
                        seatId
                );
    }




    @PostMapping("/generate/{flightId}")
    public String generateSeats(
            @PathVariable Long flightId) {

        System.out.println(
                "GENERATING SEATS FOR FLIGHT : "
                        + flightId
        );

        seatGenerationService.generateSeats(
                flightId
        );

        return "Seats generated successfully";
    }



}