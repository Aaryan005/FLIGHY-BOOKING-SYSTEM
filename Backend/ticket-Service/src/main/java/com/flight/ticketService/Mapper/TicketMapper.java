package com.flight.ticketService.Mapper;

import com.flight.ticketService.Dto.TicketRequest;
import com.flight.ticketService.Dto.TicketResponse;
import com.flight.ticketService.Entity.Ticket;
import org.springframework.stereotype.Component;

@Component
public class TicketMapper {

    public Ticket toEntity(TicketRequest request) {

        Ticket ticket = new Ticket();

        ticket.setBookingId(request.bookingId());
        ticket.setTotalFare(request.totalFare());

        return ticket;
    }
}