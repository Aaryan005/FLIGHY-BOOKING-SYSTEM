package com.example.booking_service.Dto;

public record TicketResponse(

        Long ticketId,
        Long bookingId,
        String pnrNumber,
        String ticketStatus

) {
}