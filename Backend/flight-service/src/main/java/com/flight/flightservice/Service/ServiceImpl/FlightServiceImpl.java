package com.flight.flightservice.Service.ServiceImpl;

import com.flight.flightservice.Dto.FlightRequest;
import com.flight.flightservice.Dto.FlightResponse;
import com.flight.flightservice.Entity.Airport;
import com.flight.flightservice.Entity.Flight;
import com.flight.flightservice.Entity.FlightStatus;
import com.flight.flightservice.Exception.AirportNotFoundException;
import com.flight.flightservice.Exception.FlightNotFoundException;
import com.flight.flightservice.Mapper.FlightMapper;
import com.flight.flightservice.Repository.AirportRepository;
import com.flight.flightservice.Repository.FlightRepository;
import com.flight.flightservice.Service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FlightServiceImpl implements FlightService {

    private final FlightRepository flightRepository;
    private final AirportRepository airportRepository;

    @Override
    public FlightResponse addFlight(FlightRequest request) {

        Airport sourceAirport = airportRepository
                .findById(request.sourceAirportId())
                .orElseThrow(() ->
                        new AirportNotFoundException("Source airport not found"));

        Airport destinationAirport = airportRepository
                .findById(request.destinationAirportId())
                .orElseThrow(() ->
                        new AirportNotFoundException("Destination airport not found"));

        Flight flight = FlightMapper.toEntity(request);

        flight.setSourceAirport(sourceAirport);
        flight.setDestinationAirport(destinationAirport);

        Flight savedFlight = flightRepository.save(flight);

        return FlightMapper.toResponse(savedFlight);
    }

    @Override
    public FlightResponse getFlightById(Long flightId) {

        Flight flight = flightRepository.findById(flightId)
                .orElseThrow(() ->
                        new FlightNotFoundException("Flight not found with id: " + flightId));

        return FlightMapper.toResponse(flight);
    }

    @Override
    public List<FlightResponse> getAllFlights() {

        return flightRepository.findAll()
                .stream()
                .map(FlightMapper::toResponse)
                .toList();
    }

    @Override
    public FlightResponse updateFlight(Long flightId,
                                       FlightRequest request) {

        Flight flight = flightRepository.findById(flightId)
                .orElseThrow(() ->
                        new FlightNotFoundException("Flight not found with id: " + flightId));

        Airport sourceAirport = airportRepository
                .findById(request.sourceAirportId())
                .orElseThrow(() ->
                        new AirportNotFoundException("Source airport not found"));

        Airport destinationAirport = airportRepository
                .findById(request.destinationAirportId())
                .orElseThrow(() ->
                        new AirportNotFoundException("Destination airport not found"));

        flight.setFlightNumber(request.flightNumber());
        flight.setAirline(request.airline());
        flight.setSourceAirport(sourceAirport);
        flight.setDestinationAirport(destinationAirport);
        flight.setDepartureTime(request.departureTime());
        flight.setArrivalTime(request.arrivalTime());
        flight.setPrice(request.price());
        flight.setAvailableSeats(request.availableSeats());
        flight.setTotalSeats(request.totalSeats());
        flight.setStatus(request.status());

        Flight updatedFlight = flightRepository.save(flight);

        return FlightMapper.toResponse(updatedFlight);
    }

    @Override
    public void deleteFlight(Long flightId) {

        Flight flight = flightRepository.findById(flightId)
                .orElseThrow(() ->
                        new FlightNotFoundException("Flight not found with id: " + flightId));

        flightRepository.delete(flight);
    }

    @Override
    public List<FlightResponse> searchFlights(String source,
                                              String destination) {

        return flightRepository
                .findBySourceAirport_CityAndDestinationAirport_City(
                        source,
                        destination
                )
                .stream()
                .map(FlightMapper::toResponse)
                .toList();
    }

    @Override
    public List<FlightResponse> getFlightsByStatus(FlightStatus status) {

        return flightRepository.findByStatus(status)
                .stream()
                .map(FlightMapper::toResponse)
                .toList();
    }

    @Override
    public FlightResponse getFlightByNumber(String flightNumber) {

        Flight flight = flightRepository.findByFlightNumber(flightNumber)
                .orElseThrow(() ->
                        new FlightNotFoundException(
                                "Flight not found with number: " + flightNumber));

        return FlightMapper.toResponse(flight);
    }
}