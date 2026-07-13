package com.flight.Additionalservice.Controller;


import com.flight.Additionalservice.Dto.FareRequest;
import com.flight.Additionalservice.Dto.FareResponse;
import com.flight.Additionalservice.Service.FareCalculationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/fare")
@RequiredArgsConstructor
public class FareCalculationController {

    private final FareCalculationService
            fareCalculationService;

    @PostMapping("/calculate")
    public FareResponse calculateFare(
            @RequestBody FareRequest request) {

        return fareCalculationService
                .calculateFare(request);
    }
}