package com.flight.Additionalservice.Service;

import com.flight.Additionalservice.Entity.AirportCharges;

import java.util.List;

public interface AirportChargeService {

    AirportCharges addAirportCharge(
            AirportCharges airportCharge
    );

    List<AirportCharges> getAllAirportCharges();

    AirportCharges getAirportCharge(
            String airportCode
    );

    AirportCharges updateAirportCharge(
            String airportCode,
            AirportCharges airportCharge
    );

    void deleteAirportCharge(
            String airportCode
    );
}