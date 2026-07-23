package com.flight.SeatService.Service.ServiceImpl;

import com.flight.SeatService.DTO.*;
import com.flight.SeatService.DtoMapper.SeatMapper;
import com.flight.SeatService.Entity.Seat;
import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatReservation;
import com.flight.SeatService.Entity.SeatStatus;
import com.flight.SeatService.Entity.SeatType;
import com.flight.SeatService.Exception.SeatAlreadyBookedException;
import com.flight.SeatService.Exception.SeatAlreadyCreatedException;
import com.flight.SeatService.Exception.SeatNotFoundException;
import com.flight.SeatService.Exception.SeatReservationNotFoundException;
import com.flight.SeatService.Repository.SeatRepository;
import com.flight.SeatService.Repository.SeatReservationRepository;
import com.flight.SeatService.Service.SeatService;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class SeatServiceImpl implements SeatService {

	private final SeatRepository seatRepository;
	private final SeatReservationRepository seatReservationRepository;
	private final SeatMapper seatMapper;

	@Override
	public String createSeatsForFlight(SeatRequest request) {
		if (seatRepository.existsByFlightId(request.flightId())) {
			throw new SeatAlreadyCreatedException("Seats already exist for flight id : " + request.flightId());
		}

		List<Seat> seats = new ArrayList<>();

		createSeats(seats, request.flightId(), request.economySeats(), "E", SeatClass.ECONOMY);

		createSeats(seats, request.flightId(), request.premiumEconomySeats(), "PE", SeatClass.PREMIUM_ECONOMY);

		createSeats(seats, request.flightId(), request.businessSeats(), "B", SeatClass.BUSINESS);

		createSeats(seats, request.flightId(), request.firstClassSeats(), "F", SeatClass.FIRST_CLASS);

		seatRepository.saveAll(seats);

		return seats.size() + " seats created successfully";
	}

	@Override
	public List<SeatResponse> getSeatsByFlight(Long flightId) {
		return seatRepository.findByFlightId(flightId).stream().map(seatMapper::toResponse).toList();
	}

	@Override
	public List<SeatResponse> getAvailableSeats(Long flightId) {
		return seatRepository
			.findByFlightIdAndSeatStatus(flightId, SeatStatus.AVAILABLE)
			.stream()
			.map(seatMapper::toResponse)
			.toList();
	}

	@Override
	public SeatResponse getSeatDetails(Long seatId) {
		Seat seat = seatRepository
			.findById(seatId)
			.orElseThrow(() -> new SeatNotFoundException("Seat not found with id : " + seatId));

		return seatMapper.toResponse(seat);
	}

	@Override
	public SeatResponse reserveSeat(SeatReservationRequest request) {
		Seat seat = seatRepository
			.findById(request.seatId())
			.orElseThrow(() -> new SeatNotFoundException("Seat not found"));

		if (seat.getSeatStatus() != SeatStatus.AVAILABLE) {
			throw new SeatAlreadyBookedException("Seat already booked");
		}

		seat.setSeatStatus(SeatStatus.RESERVED);

		seatRepository.save(seat);

		SeatReservation reservation = new SeatReservation();

		reservation.setBookingId(request.bookingId());

		reservation.setFlightId(request.flightId());

		reservation.setSeatId(seat.getSeatId());

		reservation.setSeatNumber(seat.getSeatNumber());

		seatReservationRepository.save(reservation);

		return seatMapper.toResponse(seat);
	}

	@Override
	public SeatResponse releaseSeat(SeatReleaseRequest request) {
		SeatReservation reservation = seatReservationRepository
			.findByBookingIdAndSeatId(request.bookingId(), request.seatId())
			.orElseThrow(() -> new SeatReservationNotFoundException("Reservation not found"));

		Seat seat = seatRepository
			.findById(reservation.getSeatId())
			.orElseThrow(() -> new SeatNotFoundException("Seat not found"));

		seat.setSeatStatus(SeatStatus.AVAILABLE);

		seatRepository.save(seat);

		seatReservationRepository.delete(reservation);

		return seatMapper.toResponse(seat);
	}

	private void createSeats(List<Seat> seats, Long flightId, Integer count, String prefix, SeatClass seatClass) {
		for (int i = 1; i <= count; i++) {
            BigDecimal seatPrice;

            switch (seatClass) {

                case FIRST_CLASS ->
                        seatPrice =
                                new BigDecimal("7000");

                case BUSINESS ->
                        seatPrice =
                                new BigDecimal("3000");

                case PREMIUM_ECONOMY ->
                        seatPrice =
                                new BigDecimal("1000");

                default ->
                        seatPrice =
                                BigDecimal.ZERO;
            }

            Seat seat = seatMapper.toEntity(
                    flightId,
                    prefix + i,
                    seatClass,
                    determineSeatType(i),
                    seatPrice
            );
			seats.add(seat);
		}
	}

	private SeatType determineSeatType(int seatNumber) {
		int position = seatNumber % 6;

		if (position == 1 || position == 0) {
			return SeatType.WINDOW;
		}

		if (position == 3 || position == 4) {
			return SeatType.AISLE;
		}

		return SeatType.MIDDLE;
	}

	@Override
	public List<SeatResponse> getAvailableSeatsByClass(Long flightId, SeatClass seatClass) {
		return seatRepository
			.findByFlightIdAndSeatClassAndSeatStatus(flightId, seatClass, SeatStatus.AVAILABLE)
			.stream()
			.map(seatMapper::toResponse)
			.toList();
	}


	@Override
	public SeatClassSummaryResponse getSeatClassSummary(Long flightId) {
		List<ClassAvailabilityResponse> classes = List.of(
			new ClassAvailabilityResponse(
				SeatClass.ECONOMY,
				seatRepository.findByFlightIdAndSeatClass(flightId, SeatClass.ECONOMY).size(),
				seatRepository
					.findByFlightIdAndSeatClassAndSeatStatus(flightId, SeatClass.ECONOMY, SeatStatus.AVAILABLE)
					.size()
			),
			new ClassAvailabilityResponse(
				SeatClass.PREMIUM_ECONOMY,
				seatRepository.findByFlightIdAndSeatClass(flightId, SeatClass.PREMIUM_ECONOMY).size(),
				seatRepository
					.findByFlightIdAndSeatClassAndSeatStatus(flightId, SeatClass.PREMIUM_ECONOMY, SeatStatus.AVAILABLE)
					.size()
			),
			new ClassAvailabilityResponse(
				SeatClass.BUSINESS,
				seatRepository.findByFlightIdAndSeatClass(flightId, SeatClass.BUSINESS).size(),
				seatRepository
					.findByFlightIdAndSeatClassAndSeatStatus(flightId, SeatClass.BUSINESS, SeatStatus.AVAILABLE)
					.size()
			),
			new ClassAvailabilityResponse(
				SeatClass.FIRST_CLASS,
				seatRepository.findByFlightIdAndSeatClass(flightId, SeatClass.FIRST_CLASS).size(),
				seatRepository
					.findByFlightIdAndSeatClassAndSeatStatus(flightId, SeatClass.FIRST_CLASS, SeatStatus.AVAILABLE)
					.size()
			)
		);

		return new SeatClassSummaryResponse(classes);
	}

    @Override
    public SeatResponse confirmSeatBooking(
            Long seatId
    ) {

        Seat seat = seatRepository
                .findById(seatId)
                .orElseThrow(
                        () -> new SeatNotFoundException(
                                "Seat not found"
                        )
                );

        seat.setSeatStatus(
                SeatStatus.BOOKED
        );

        seatRepository.save(seat);

        return seatMapper.toResponse(seat);
    }
}
