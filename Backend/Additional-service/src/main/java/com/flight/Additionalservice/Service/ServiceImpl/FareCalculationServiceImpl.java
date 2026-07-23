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
        System.out.println(
                "Service IDs = " + request.serviceIds()
        );

        FlightResponse flight =
                flightClient.getFlightById(
                        request.flightId()
                );

        SeatResponse seat =
                seatClient.getSeatById(
                        request.seatId()
                );
        BigDecimal seatPrice =
                seat.seatPrice();

        BigDecimal additionalServiceCharge =
                BigDecimal.ZERO;

        if (request.serviceIds() != null) {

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
        }

    /*
        TEMP FIX

        Airport Service was moved to
        Master Service.

        Until Master Service integration
        is completed use ZERO charges.
     */

        BigDecimal sourceAirportCharge =
                BigDecimal.ZERO;

        BigDecimal destinationAirportCharge =
                BigDecimal.ZERO;

        BigDecimal baseFare =
                flight.baseFare();

        if (baseFare == null) {

            throw new RuntimeException(
                    "Flight base fare is null for flight "
                            + request.flightId()
            );
        }

        BigDecimal subtotal =
                baseFare
                        .add(seatPrice)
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
                subtotal.multiply(gstRate);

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