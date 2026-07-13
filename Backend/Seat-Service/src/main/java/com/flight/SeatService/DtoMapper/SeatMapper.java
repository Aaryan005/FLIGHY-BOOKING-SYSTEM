package com.flight.SeatService.DtoMapper;



import com.flight.SeatService.DTO.SeatResponse;
import com.flight.SeatService.Entity.Seat;
import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatStatus;
import com.flight.SeatService.Entity.SeatType;
import org.springframework.stereotype.Component;

@Component
public class SeatMapper {

    public Seat toEntity(
            Long flightId,
            String seatNumber,
            SeatClass seatClass,
            SeatType seatType
    ) {

        Seat seat = new Seat();

        seat.setFlightId(flightId);
        seat.setSeatNumber(seatNumber);
        seat.setSeatClass(seatClass);
        seat.setSeatType(seatType);
        seat.setStatus(SeatStatus.AVAILABLE);

        return seat;
    }

    public SeatResponse toResponse(
            Seat seat
    ) {

        return new SeatResponse(
                seat.getSeatId(),
                seat.getFlightId(),
                seat.getSeatNumber(),
                seat.getSeatType(),
                seat.getSeatClass(),
                seat.getStatus()
        );
    }
}