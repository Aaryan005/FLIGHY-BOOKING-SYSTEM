package com.flight.Additionalservice.Service.ServiceImpl;

import com.flight.Additionalservice.Entity.AirportCharges   ;
import com.flight.Additionalservice.Repository.AirportChargeRepository;
import com.flight.Additionalservice.Service.AirportChargeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AirportChargeServiceImpl
        implements AirportChargeService {

    private final AirportChargeRepository airportChargeRepository;

    @Override
    public AirportCharges addAirportCharge(
            AirportCharges airportCharge) {

        return airportChargeRepository.save(
                airportCharge
        );
    }

    @Override
    public List<AirportCharges> getAllAirportCharges() {

        return airportChargeRepository.findAll();
    }

    @Override
    public AirportCharges getAirportCharge(
            String airportCode) {

        return airportChargeRepository
                .findByAirportCode(airportCode)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Airport charge not found for : "
                                        + airportCode
                        ));
    }

    @Override
    public AirportCharges updateAirportCharge(
            String airportCode,
            AirportCharges airportCharge) {

        AirportCharges existingAirportCharge =
                airportChargeRepository
                        .findByAirportCode(airportCode)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Airport charge not found for : "
                                                + airportCode
                                ));

        existingAirportCharge.setCharge(
                airportCharge.getCharge()
        );

        return airportChargeRepository.save(
                existingAirportCharge
        );
    }

    @Override
    public void deleteAirportCharge(
            String airportCode) {

        AirportCharges airportCharge =
                airportChargeRepository
                        .findByAirportCode(airportCode)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Airport charge not found for : "
                                                + airportCode
                                ));

        airportChargeRepository.delete(
                airportCharge
        );
    }
}