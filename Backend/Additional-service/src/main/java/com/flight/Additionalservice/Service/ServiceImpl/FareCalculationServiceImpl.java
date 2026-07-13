package com.flight.Additionalservice.Service.ServiceImpl;

import com.flight.Additionalservice.Client.FlightFeignClient;
import com.flight.Additionalservice.Client.SeatFeignClient;
import com.flight.Additionalservice.Dto.*;
import com.flight.Additionalservice.Entity.ServicePricing;
import com.flight.Additionalservice.Exception.ResourceNotFoundException;
import com.flight.Additionalservice.Repository.ServicePricingRepository;
import com.flight.Additionalservice.Service.FareCalculationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;


@Service
@RequiredArgsConstructor
public class FareCalculationServiceImpl
        implements FareCalculationService {

    private final FlightFeignClient flightClient;
    private final SeatFeignClient seatClient;
    private final ServicePricingRepository servicePricingRepository;

    @Override
    public FareResponse calculateFare(FareRequest request) {

        FlightResponse flight =
                flightClient.getFlightById(
                        request.flightId()
                );

        AirportResponse sourceAirport =
                flightClient.getAirportByCode(
                        flight.sourceAirportCode()
                );

        AirportResponse destinationAirport =
                flightClient.getAirportByCode(
                        flight.destinationAirportCode()
                );

        SeatResponse seat =
                seatClient.getSeatById(
                        request.seatId()
                );

        BigDecimal additionalServiceCharge =
            BigDecimal.ZERO;

        for (Long serviceId :
                request.serviceIds()) {

            ServicePricing pricing =
                    servicePricingRepository
                            .findById(serviceId)
                            .orElseThrow(() ->
                                    new ResourceNotFoundException(
                                            "Service not found : "
                                                    + serviceId));

                additionalServiceCharge =
                    additionalServiceCharge.add(
                            pricing.getPrice()
                    );
        }

        BigDecimal baseFare =
                flight.price();

        BigDecimal sourceAirportCharge =
                sourceAirport.airportCharge();

        BigDecimal destinationAirportCharge =
                destinationAirport.airportCharge();

        BigDecimal subtotal =
                baseFare
                        .add(sourceAirportCharge)
                        .add(destinationAirportCharge)
                        .add(additionalServiceCharge);

        BigDecimal gstRate;


        switch (seat.seatClass()) {

            case ECONOMY ->
                    gstRate = BigDecimal.valueOf(0.05);

            case PREMIUM_ECONOMY,
                 BUSINESS ->
                    gstRate = BigDecimal.valueOf(0.12);

            case FIRST_CLASS ->
                    gstRate = BigDecimal.valueOf(0.18);

            default ->
                    gstRate = BigDecimal.valueOf(0.05);
        }

        BigDecimal gst =
                baseFare.multiply(gstRate);

        BigDecimal totalFare =
                subtotal.add(gst);

        return new FareResponse(
                baseFare,
                sourceAirportCharge,
                destinationAirportCharge,
                additionalServiceCharge,
                gst,
                totalFare
        );
    }
}