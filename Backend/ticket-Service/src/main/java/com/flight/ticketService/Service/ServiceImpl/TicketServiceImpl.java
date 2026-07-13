package com.flight.ticketService.Service.ServiceImpl;

import com.flight.ticketService.Dto.TicketRequest;
import com.flight.ticketService.Dto.TicketResponse;
import com.flight.ticketService.Entity.Ticket;
import com.flight.ticketService.Entity.TicketStatus;
import com.flight.ticketService.Exception.TicketAlreadyCancelledException;
import com.flight.ticketService.Exception.TicketAlreadyExistsException;
import com.flight.ticketService.Exception.TicketNotFoundException;
import com.flight.ticketService.Mapper.TicketMapper;
import com.flight.ticketService.Repository.TicketRepository;
import com.flight.ticketService.Service.TicketService;
import com.flight.ticketService.Util.PnrGeneratorUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final TicketMapper ticketMapper;

    @Override
    public TicketResponse generateTicket(
            TicketRequest request) {

        if (ticketRepository.existsByBookingId(
                request.bookingId())) {

            throw new TicketAlreadyExistsException(
                    "Ticket already exists for booking id : "
                            + request.bookingId()
            );
        }

        Ticket ticket = ticketMapper.toEntity(request);

        ticket.setPnrNumber(generateUniquePnr());

        ticket.setTicketStatus(
                TicketStatus.GENERATED
        );

        Ticket savedTicket =
                ticketRepository.save(ticket);

        return ticketMapper.toResponse(savedTicket);
    }

    @Override
    public TicketResponse getTicketById(
            Long ticketId) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() ->
                        new TicketNotFoundException(
                                "Ticket not found with id : "
                                        + ticketId
                        ));

        return ticketMapper.toResponse(ticket);
    }

    @Override
    public TicketResponse getTicketByBookingId(
            Long bookingId) {

        Ticket ticket = ticketRepository
                .findByBookingId(bookingId)
                .orElseThrow(() ->
                        new TicketNotFoundException(
                                "Ticket not found for booking id : "
                                        + bookingId
                        ));

        return ticketMapper.toResponse(ticket);
    }

    @Override
    public TicketResponse cancelTicket(
            Long ticketId) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() ->
                        new TicketNotFoundException(
                                "Ticket not found with id : "
                                        + ticketId
                        ));

        if (ticket.getTicketStatus()
                == TicketStatus.CANCELLED) {

            throw new TicketAlreadyCancelledException(
                    "Ticket already cancelled"
            );
        }

        ticket.setTicketStatus(
                TicketStatus.CANCELLED
        );

        Ticket updatedTicket =
                ticketRepository.save(ticket);

        return ticketMapper.toResponse(updatedTicket);
    }

    private String generateUniquePnr() {

        String pnr;

        do {
            pnr = PnrGeneratorUtil.generatePNR();
        }
        while (ticketRepository.existsByPnrNumber(pnr));

        return pnr;
    }

    @Override
    public TicketResponse getTicketByPnr(
            String pnrNumber) {

        Ticket ticket = ticketRepository
                .findByPnrNumber(pnrNumber)
                .orElseThrow(() ->
                        new TicketNotFoundException(
                                "Ticket not found with PNR : "
                                        + pnrNumber
                        ));

        return ticketMapper.toResponse(ticket);
    }
}