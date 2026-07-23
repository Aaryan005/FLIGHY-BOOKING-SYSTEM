package com.flight.MasterService.Mapper;


import com.flight.MasterService.DTO.AircraftRequest;
import com.flight.MasterService.DTO.AircraftResponse;
import com.flight.MasterService.Entity.Aircraft;

public class AircraftMapper {

    public static Aircraft toEntity(AircraftRequest request) {

        return Aircraft.builder()
                .aircraftCode(request.aircraftCode())
                .model(request.model())
                .totalSeats(request.totalSeats())
                .firstClassSeats(request.firstClassSeats())
                .businessSeats(request.businessSeats())
                .premiumEconomySeats(request.premiumEconomySeats())
                .economySeats(request.economySeats())
                .seatLayout(request.seatLayout())
                .active(request.active())
                .build();
    }

    public static AircraftResponse toResponse(Aircraft aircraft) {

        return new AircraftResponse(
                aircraft.getAircraftId(),
                aircraft.getAircraftCode(),
                aircraft.getModel(),
                aircraft.getTotalSeats(),
                aircraft.getFirstClassSeats(),
                aircraft.getBusinessSeats(),
                aircraft.getPremiumEconomySeats(),
                aircraft.getEconomySeats(),
                aircraft.getSeatLayout(),
                aircraft.getActive()
        );
    }
}