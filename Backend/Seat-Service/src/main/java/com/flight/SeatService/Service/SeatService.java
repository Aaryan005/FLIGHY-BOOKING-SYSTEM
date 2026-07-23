package com.flight.SeatService.Service;

import com.flight.SeatService.DTO.*;
import com.flight.SeatService.Entity.Seat;
import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatStatus;
import java.util.List;

public interface SeatService {
	String createSeatsForFlight(SeatRequest request);

	List<SeatResponse> getSeatsByFlight(Long flightId);

	List<SeatResponse> getAvailableSeats(Long flightId);

	SeatResponse getSeatDetails(Long seatId);

	SeatResponse reserveSeat(SeatReservationRequest request);

	SeatResponse releaseSeat(SeatReleaseRequest request);

	List<SeatResponse> getAvailableSeatsByClass(Long flightId, SeatClass seatClass);


	SeatClassSummaryResponse getSeatClassSummary(Long flightId);

    SeatResponse confirmSeatBooking(Long seatId);
}
