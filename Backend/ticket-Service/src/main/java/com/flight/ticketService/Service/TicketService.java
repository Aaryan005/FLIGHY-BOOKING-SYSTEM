package com.flight.ticketService.Service;

import com.flight.ticketService.Dto.TicketRequest;
import com.flight.ticketService.Dto.TicketResponse;

public interface TicketService {

    TicketResponse generateTicket(
            TicketRequest request
    );

    TicketResponse getTicketById(
            Long ticketId
    );

    TicketResponse getTicketByBookingId(
            Long bookingId
    );

    TicketResponse cancelTicket(
            Long ticketId
    );
    TicketResponse getTicketByPnr(String pnr);

    byte[] generateTicketPdf(
            Long bookingId
    );
}