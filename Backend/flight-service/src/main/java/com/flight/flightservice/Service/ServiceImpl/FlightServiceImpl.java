package com.flight.flightservice.Service.ServiceImpl;

import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.Flight;
import com.flight.flightservice.Entity.FlightStatus;
import com.flight.flightservice.Exception.FlightNotFoundException;
import com.flight.flightservice.Mapper.FlightMapper;
import com.flight.flightservice.Repository.FlightRepository;
import com.flight.flightservice.Service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.flight.flightservice.Client.MasterServiceClient;
import com.flight.flightservice.Dto.AirportResponse;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FlightServiceImpl implements FlightService {

    private final FlightRepository flightRepository;
    private final MasterServiceClient masterServiceClient;

    @Override
    public FlightResponse addFlight(
            FlightRequest request) {

        Flight flight =
                FlightMapper.toEntity(request);

        Flight savedFlight =
                flightRepository.save(flight);

        return buildFlightResponse(
                savedFlight
        );
    }

    @Override
    public FlightResponse getFlightById(
            Long flightId) {

        Flight flight =
                flightRepository.findById(flightId)
                        .orElseThrow(() ->
                                new FlightNotFoundException(
                                        "Flight not found with id: "
                                                + flightId
                                ));

        return buildFlightResponse(
                flight
        );
    }

    @Override
    public List<FlightResponse> getAllFlights() {
        updateFlightStatuses();
        return flightRepository.findAll()
                .stream()
                .map(this::buildFlightResponse)
                .toList();
    }
    private void updateFlightStatuses() {

        LocalDateTime now = LocalDateTime.now();

        List<Flight> flights =
                flightRepository.findAll();

        for (Flight flight : flights) {

            if (flight.getStatus() ==
                    FlightStatus.CANCELLED) {
                continue;
            }

            LocalDateTime departure =
                    flight.getDepartureTime();

            LocalDateTime arrival =
                    flight.getArrivalTime();

            if (now.isAfter(arrival)) {

                flight.setStatus(
                        FlightStatus.COMPLETED);

            } else if (
                    Duration.between(
                            departure,
                            now
                    ).toMinutes() >= 0) {

                flight.setStatus(
                        FlightStatus.DEPARTED);

            } else {

                long minutesToDeparture =
                        Duration.between(
                                now,
                                departure
                        ).toMinutes();

                if (minutesToDeparture <= 60 &&
                        minutesToDeparture > 0) {

                    flight.setStatus(
                            FlightStatus.BOARDING);

                } else {

                    flight.setStatus(
                            FlightStatus.SCHEDULED);
                }
            }
        }

        flightRepository.saveAll(
                flights
        );
    }
    @Override
    public FlightResponse updateFlight(
            Long flightId,
            FlightRequest request) {

        Flight flight =
                flightRepository.findById(flightId)
                        .orElseThrow(() ->
                                new FlightNotFoundException(
                                        "Flight not found with id: "
                                                + flightId
                                ));

        flight.setFlightNumber(
                request.flightNumber()
        );

        flight.setScheduleId(
                request.scheduleId()
        );

        flight.setRouteId(
                request.routeId()
        );

        flight.setAircraftId(
                request.aircraftId()
        );

        flight.setSourceAirportId(
                request.sourceAirportId()
        );

        flight.setDestinationAirportId(
                request.destinationAirportId()
        );

        flight.setDepartureTime(
                request.departureTime()
        );

        flight.setArrivalTime(
                request.arrivalTime()
        );

        flight.setAvailableSeats(
                request.availableSeats()
        );

        flight.setTotalSeats(
                request.totalSeats()
        );

        flight.setStatus(
                request.status()
        );

        Flight updatedFlight =
                flightRepository.save(flight);

        return buildFlightResponse(
                updatedFlight
        );
    }


    @Override
    public void deleteFlight(
            Long flightId) {

        Flight flight =
                flightRepository.findById(flightId)
                        .orElseThrow(() ->
                                new FlightNotFoundException(
                                        "Flight not found with id: "
                                                + flightId
                                ));

        flight.setActive(false);

        flightRepository.save(flight);
    }

    @Override
    public List<FlightResponse> searchFlights(
            Long sourceAirportId,
            Long destinationAirportId,
            LocalDate flightDate
    ) {

        return flightRepository
                .findBySourceAirportIdAndDestinationAirportIdAndFlightDateAndStatus(
                        sourceAirportId,
                        destinationAirportId,
                        flightDate,
                        FlightStatus.SCHEDULED
                )
                .stream()
                .map(this::buildFlightResponse)
                .toList();
    }



    @Override
    public List<FlightResponse> getFlightsByStatus(
            FlightStatus status) {

        return flightRepository.findByStatus(status)
                .stream()
                .map(this::buildFlightResponse)
                .toList();
    }

    @Override
    public FlightResponse getFlightByNumber(
            String flightNumber) {

        Flight flight =
                flightRepository.findByFlightNumber(
                                flightNumber
                        )
                        .orElseThrow(() ->
                                new FlightNotFoundException(
                                        "Flight not found with number: "
                                                + flightNumber
                                ));

        return buildFlightResponse(
                flight
        );
    }

    @Override
    public void decreaseAvailableSeats(
            Long flightId,
            Integer count) {

        Flight flight =
                flightRepository.findById(flightId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Flight not found"
                                ));

        if (flight.getAvailableSeats() < count) {

            throw new RuntimeException(
                    "Not enough seats available"
            );
        }

        flight.setAvailableSeats(
                flight.getAvailableSeats() - count
        );

        flight.setBookedSeats(
                flight.getBookedSeats() + count
        );

        flightRepository.save(flight);
    }

    @Override
    public void increaseAvailableSeats(
            Long flightId,
            Integer count) {

        Flight flight =
                flightRepository.findById(flightId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Flight not found"
                                ));

        flight.setAvailableSeats(
                flight.getAvailableSeats() + count
        );

        flight.setBookedSeats(
                flight.getBookedSeats() - count
        );

        flightRepository.save(flight);
    }
    private FlightResponse buildFlightResponse(
            Flight flight
    ) {

        AirportResponse sourceAirport =
                masterServiceClient.getAirportById(
                        flight.getSourceAirportId()
                );

        AirportResponse destinationAirport =
                masterServiceClient.getAirportById(
                        flight.getDestinationAirportId()
                );

        return FlightMapper.toResponse(
                flight,
                sourceAirport,
                destinationAirport
        );
    }
}
