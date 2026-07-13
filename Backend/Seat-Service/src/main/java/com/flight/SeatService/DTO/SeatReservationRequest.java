package com.flight.SeatService.DTO;



import jakarta.validation.constraints.NotNull;

public record SeatReservationRequest(

        @NotNull(message = "Booking ID is required")
        Long bookingId,

        @NotNull(message = "Flight ID is required")
        Long flightId,

        @NotNull(message = "Seat ID is required")
        Long seatId

) {
}