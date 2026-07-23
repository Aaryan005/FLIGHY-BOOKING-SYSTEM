package com.flight.MasterService.Service.ServiceIMPL;

import com.flight.MasterService.DTO.FlightScheduleRequest;
import com.flight.MasterService.DTO.FlightScheduleResponse;
import com.flight.MasterService.Entity.Aircraft;
import com.flight.MasterService.Entity.Airport;
import com.flight.MasterService.Entity.FlightSchedule;
import com.flight.MasterService.Entity.Route;
import com.flight.MasterService.Exception.ResourceNotFoundException;
import com.flight.MasterService.Mapper.FlightScheduleMapper;
import com.flight.MasterService.Repository.AircraftRepository;
import com.flight.MasterService.Repository.AirportRepository;
import com.flight.MasterService.Repository.FlightScheduleRepository;
import com.flight.MasterService.Repository.RouteRepository;
import com.flight.MasterService.Service.FlightScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FlightScheduleServiceImpl
        implements FlightScheduleService {

    private final FlightScheduleRepository scheduleRepository;
    private final RouteRepository routeRepository;
    private final AircraftRepository aircraftRepository;
    private final AirportRepository airportRepository;

    @Override
    public FlightScheduleResponse createSchedule(
            FlightScheduleRequest request) {

        validateSchedule(request);

        FlightSchedule schedule =
                FlightScheduleMapper.toEntity(request);

        FlightSchedule savedSchedule =
                scheduleRepository.save(schedule);

        return buildResponse(savedSchedule);
    }

    @Override
    public List<FlightScheduleResponse> getAllSchedules() {

        return scheduleRepository.findAll()
                .stream()
                .map(this::buildResponse)
                .toList();
    }

    @Override
    public FlightScheduleResponse getScheduleById(
            Long scheduleId) {

        FlightSchedule schedule =
                scheduleRepository.findById(scheduleId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Schedule not found with id : "
                                                + scheduleId
                                ));

        return buildResponse(schedule);
    }

    @Override
    public FlightScheduleResponse updateSchedule(
            Long scheduleId,
            FlightScheduleRequest request) {

        validateUpdate(
                request,
                scheduleId
        );

        FlightSchedule schedule =
                scheduleRepository.findById(scheduleId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Schedule not found with id : "
                                                + scheduleId
                                ));

        schedule.setFlightNumber(
                request.flightNumber()
        );

        schedule.setRouteId(
                request.routeId()
        );

        schedule.setAircraftId(
                request.aircraftId()
        );

        schedule.setDepartureTime(
                request.departureTime()
        );

        schedule.setArrivalTime(
                request.arrivalTime()
        );

        schedule.setOperatingDays(
                request.operatingDays()
        );

        schedule.setActive(
                request.active()
        );

        FlightSchedule updatedSchedule =
                scheduleRepository.save(schedule);

        return buildResponse(updatedSchedule);
    }

    @Override
    public void deleteSchedule(
            Long scheduleId) {

        FlightSchedule schedule =
                scheduleRepository.findById(scheduleId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Schedule not found with id : "
                                                + scheduleId
                                ));

        schedule.setActive(false);

        scheduleRepository.save(schedule);
    }

    private FlightScheduleResponse buildResponse(
            FlightSchedule schedule) {

        Route route =
                routeRepository.findById(
                        schedule.getRouteId()
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Route not found"
                        ));

        Aircraft aircraft =
                aircraftRepository.findById(
                        schedule.getAircraftId()
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Aircraft not found"
                        ));

        Airport sourceAirport =
                airportRepository.findById(
                        route.getSourceAirportId()
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Source Airport not found"
                        ));

        Airport destinationAirport =
                airportRepository.findById(
                        route.getDestinationAirportId()
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Destination Airport not found"
                        ));

        return FlightScheduleMapper.toResponse(
                schedule,
                route,
                sourceAirport,
                destinationAirport,
                aircraft
        );
    }

    private void validateSchedule(
            FlightScheduleRequest request) {

        if (scheduleRepository.existsByFlightNumber(
                request.flightNumber())) {

            throw new RuntimeException(
                    "Flight Number already exists"
            );
        }

        if (!routeRepository.existsById(
                request.routeId())) {

            throw new RuntimeException(
                    "Invalid Route Id"
            );
        }

        if (!aircraftRepository.existsById(
                request.aircraftId())) {

            throw new RuntimeException(
                    "Invalid Aircraft Id"
            );
        }
    }

    private void validateUpdate(
            FlightScheduleRequest request,
            Long scheduleId) {

        FlightSchedule existingSchedule =
                scheduleRepository.findByFlightNumber(
                        request.flightNumber()
                ).orElse(null);

        if (existingSchedule != null &&
                !existingSchedule.getScheduleId()
                        .equals(scheduleId)) {

            throw new RuntimeException(
                    "Flight Number already exists"
            );
        }

        if (!routeRepository.existsById(
                request.routeId())) {

            throw new RuntimeException(
                    "Invalid Route Id"
            );
        }

        if (!aircraftRepository.existsById(
                request.aircraftId())) {

            throw new RuntimeException(
                    "Invalid Aircraft Id"
            );
        }
    }
}