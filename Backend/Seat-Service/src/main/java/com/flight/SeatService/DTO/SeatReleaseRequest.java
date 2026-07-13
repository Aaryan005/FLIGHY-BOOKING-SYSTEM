package com.flight.SeatService.DTO;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record SeatReleaseRequest(

        @NotNull(message = "Booking ID is required")
        Long bookingId,

        @NotNull(message = "Seat ID is required")
        Long seatId

) {
}
