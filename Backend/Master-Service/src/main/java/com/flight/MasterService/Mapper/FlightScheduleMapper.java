package com.flight.MasterService.Mapper;

import com.flight.MasterService.DTO.FlightScheduleRequest;
import com.flight.MasterService.DTO.FlightScheduleResponse;
import com.flight.MasterService.Entity.Aircraft;
import com.flight.MasterService.Entity.Airport;
import com.flight.MasterService.Entity.FlightSchedule;
import com.flight.MasterService.Entity.Route;

public class FlightScheduleMapper {

    public static FlightSchedule toEntity(
            FlightScheduleRequest request) {

        FlightSchedule schedule = new FlightSchedule();

        schedule.setFlightNumber(request.flightNumber());
        schedule.setRouteId(request.routeId());
        schedule.setAircraftId(request.aircraftId());
        schedule.setDepartureTime(request.departureTime());
        schedule.setArrivalTime(request.arrivalTime());
        schedule.setOperatingDays(request.operatingDays());
        schedule.setActive(request.active());

        return schedule;
    }

    public static FlightScheduleResponse toResponse(
            FlightSchedule schedule,
            Route route,
            Airport sourceAirport,
            Airport destinationAirport,
            Aircraft aircraft) {

        return new FlightScheduleResponse(

                schedule.getScheduleId(),

                schedule.getFlightNumber(),

                route.getRouteId(),

                sourceAirport.getAirportCode(),
                destinationAirport.getAirportCode(),

                aircraft.getAircraftId(),
                aircraft.getAircraftCode(),
                aircraft.getModel(),

                schedule.getDepartureTime(),

                schedule.getArrivalTime(),

                schedule.getOperatingDays(),

                schedule.getActive()
        );
    }
}