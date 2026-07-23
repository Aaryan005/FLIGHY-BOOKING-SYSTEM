package com.flight.MasterService.Service.ServiceIMPL;

import com.flight.MasterService.DTO.AircraftRequest;
import com.flight.MasterService.DTO.AircraftResponse;
import com.flight.MasterService.Entity.Aircraft;
import com.flight.MasterService.Exception.ResourceNotFoundException;
import com.flight.MasterService.Mapper.AircraftMapper;
import com.flight.MasterService.Repository.AircraftRepository;
import com.flight.MasterService.Service.AircraftService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AircraftServiceImpl implements AircraftService {

    private final AircraftRepository aircraftRepository;

    @Override
    public AircraftResponse createAircraft(AircraftRequest request) {

        validateAircraft(request);

        if (aircraftRepository.existsByAircraftCode(
                request.aircraftCode())) {
            throw new RuntimeException(
                    "Aircraft code already exists");
        }

        Aircraft aircraft =
                AircraftMapper.toEntity(request);

        return AircraftMapper.toResponse(
                aircraftRepository.save(aircraft));
    }

    @Override
    public List<AircraftResponse> getAllAircraft() {

        return aircraftRepository.findAll()
                .stream()
                .map(AircraftMapper::toResponse)
                .toList();
    }

    @Override
    public AircraftResponse getAircraftById(Long aircraftId) {

        Aircraft aircraft = aircraftRepository.findById(aircraftId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Aircraft not found with id : " + aircraftId));

        return AircraftMapper.toResponse(aircraft);
    }

    @Override
    public AircraftResponse updateAircraft(Long aircraftId,
                                           AircraftRequest request) {

        validateAircraft(request);

        Aircraft aircraft = aircraftRepository.findById(aircraftId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Aircraft not found with id : " + aircraftId));

        aircraft.setAircraftCode(request.aircraftCode());
        aircraft.setModel(request.model());
        aircraft.setTotalSeats(request.totalSeats());
        aircraft.setFirstClassSeats(request.firstClassSeats());
        aircraft.setBusinessSeats(request.businessSeats());
        aircraft.setPremiumEconomySeats(
                request.premiumEconomySeats());
        aircraft.setEconomySeats(request.economySeats());
        aircraft.setSeatLayout(request.seatLayout());
        aircraft.setActive(request.active());

        return AircraftMapper.toResponse(
                aircraftRepository.save(aircraft));
    }

    @Override
    public void deleteAircraft(Long aircraftId) {

        Aircraft aircraft = aircraftRepository.findById(aircraftId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Aircraft not found with id : " + aircraftId));

        aircraft.setActive(false);

        aircraftRepository.save(aircraft);
    }

    private void validateAircraft(AircraftRequest request) {

        int cabinSeats =
                request.firstClassSeats()
                        + request.businessSeats()
                        + request.premiumEconomySeats()
                        + request.economySeats();

        if (!cabinSeatsEqualsTotal(
                cabinSeats,
                request.totalSeats())) {

            throw new RuntimeException(
                    "Cabin seat count must equal total seats");
        }
    }

    private boolean cabinSeatsEqualsTotal(
            int cabinSeats,
            int totalSeats) {

        return cabinSeats == totalSeats;
    }
}
