package com.flight.ticketService.Service.ServiceImpl;

import com.flight.ticketService.Client.BookingClient;
import com.flight.ticketService.Client.FlightClient;
import com.flight.ticketService.Client.SeatClient;
import com.flight.ticketService.Dto.*;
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

import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfWriter;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;

import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final TicketMapper ticketMapper;
    private final BookingClient bookingFeignClient;

    private final FlightClient flightFeignClient;
    private final SeatClient seatClient;


    private TicketResponse buildTicketResponse(
            Ticket ticket
    ) {

        BookingResponse booking =
                bookingFeignClient.getBookingById(
                        ticket.getBookingId()
                );

        FlightResponse flight =
                flightFeignClient.getFlightById(
                        booking.flightId()
                );

        List<PassengerTicketResponse> passengerTickets =
                booking.passengers()
                        .stream()
                        .map(passenger -> {

                            SeatResponse seat =
                                    seatClient.getSeatById(
                                            passenger.seatId()
                                    );

                            return new PassengerTicketResponse(

                                    passenger.firstName()
                                            + " "
                                            + passenger.lastName(),

                                    seat.seatNumber()
                            );
                        })
                        .toList();

        return new TicketResponse(

                ticket.getTicketId(),

                ticket.getBookingId(),

                ticket.getPnrNumber(),

                ticket.getTicketStatus(),

                ticket.getIssueDate(),

                ticket.getTotalFare(),

                flight.flightId(),

                flight.flightNumber(),

                flight.sourceCity(),

                flight.destinationCity(),

                flight.flightDate(),

                passengerTickets
        );
    }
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

        return new TicketResponse(

                savedTicket.getTicketId(),

                savedTicket.getBookingId(),

                savedTicket.getPnrNumber(),

                savedTicket.getTicketStatus(),

                savedTicket.getIssueDate(),

                savedTicket.getTotalFare(),

                null,

                null,

                null,

                null,

                null,

                List.of()
        );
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

        return buildTicketResponse(ticket);
    }

    @Override
    public TicketResponse getTicketByBookingId(
            Long bookingId
    ) {

        Ticket ticket =
                ticketRepository
                        .findByBookingId(bookingId)
                        .orElseThrow(() ->
                                new TicketNotFoundException(
                                        "Ticket not found for booking id : "
                                                + bookingId
                                ));

        BookingResponse booking =
                bookingFeignClient.getBookingById(
                        bookingId
                );

        FlightResponse flight =
                flightFeignClient.getFlightById(
                        booking.flightId()
                );

        System.out.println("Booking = " + booking);
        System.out.println("Flight = " + flight);

        return buildTicketResponse(ticket);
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

        return buildTicketResponse(updatedTicket);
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

        return buildTicketResponse(ticket);
    }
    @Override
    public byte[] generateTicketPdf(
            Long bookingId
    ) {

        TicketResponse ticket =
                getTicketByBookingId(
                        bookingId
                );

        try {

            ByteArrayOutputStream out =
                    new ByteArrayOutputStream();

            Document document =
                    new Document(
                            PageSize.A4,
                            30,
                            30,
                            30,
                            30
                    );

            PdfWriter.getInstance(
                    document,
                    out
            );

            document.open();

            // =====================
            // FONTS
            // =====================

            Font titleFont =
                    new Font(
                            Font.FontFamily.HELVETICA,
                            22,
                            Font.BOLD,
                            BaseColor.WHITE
                    );

            Font headingFont =
                    new Font(
                            Font.FontFamily.HELVETICA,
                            14,
                            Font.BOLD
                    );

            Font bodyFont =
                    new Font(
                            Font.FontFamily.HELVETICA,
                            12
                    );

            // =====================
            // HEADER
            // =====================

            PdfPTable header =
                    new PdfPTable(1);

            header.setWidthPercentage(100);

            PdfPCell headerCell =
                    new PdfPCell(
                            new Phrase(
                                    "SKYWAY AIRLINES\nE-TICKET",
                                    titleFont
                            )
                    );

            headerCell.setBackgroundColor(
                    new BaseColor(126, 87, 194)
            );

            headerCell.setHorizontalAlignment(
                    Element.ALIGN_CENTER
            );

            headerCell.setPadding(15);

            headerCell.setBorder(
                    Rectangle.NO_BORDER
            );

            header.addCell(headerCell);

            document.add(header);

            document.add(
                    Chunk.NEWLINE
            );

            // =====================
            // BOOKING INFO
            // =====================

            PdfPTable bookingTable =
                    new PdfPTable(2);

            bookingTable.setWidthPercentage(100);

            bookingTable.addCell("PNR");
            bookingTable.addCell(ticket.pnrNumber());

            bookingTable.addCell("Booking ID");
            bookingTable.addCell(
                    String.valueOf(ticket.bookingId())
            );

            bookingTable.addCell("Status");
            bookingTable.addCell(
                    ticket.ticketStatus().name()
            );

            bookingTable.addCell("Journey Date");
            bookingTable.addCell(
                    String.valueOf(
                            ticket.flightDate()
                    )
            );

            document.add(bookingTable);

            document.add(
                    Chunk.NEWLINE
            );

            // =====================
            // FLIGHT DETAILS
            // =====================

            Paragraph flightTitle =
                    new Paragraph(
                            "FLIGHT DETAILS",
                            headingFont
                    );

            document.add(flightTitle);

            document.add(
                    new Paragraph(
                            "Flight Number : "
                                    + ticket.flightNumber(),
                            bodyFont
                    )
            );

            document.add(
                    new Paragraph(
                            "Route : "
                                    + ticket.sourceCity()
                                    + " → "
                                    + ticket.destinationCity(),
                            bodyFont
                    )
            );

            document.add(
                    Chunk.NEWLINE
            );

            // =====================
            // PASSENGERS
            // =====================

            Paragraph passengerTitle =
                    new Paragraph(
                            "PASSENGER DETAILS",
                            headingFont
                    );

            document.add(passengerTitle);

            PdfPTable passengerTable =
                    new PdfPTable(2);

            passengerTable.setWidthPercentage(100);

            PdfPCell p1 =
                    new PdfPCell(
                            new Phrase("Passenger")
                    );

            p1.setBackgroundColor(
                    BaseColor.LIGHT_GRAY
            );

            PdfPCell p2 =
                    new PdfPCell(
                            new Phrase("Seat")
                    );

            p2.setBackgroundColor(
                    BaseColor.LIGHT_GRAY
            );

            passengerTable.addCell(p1);
            passengerTable.addCell(p2);

            for (
                    PassengerTicketResponse passenger
                    : ticket.passengers()
            ) {

                passengerTable.addCell(
                        passenger.passengerName()
                );

                passengerTable.addCell(
                        passenger.seatNumber()
                );
            }

            document.add(passengerTable);

            document.add(
                    Chunk.NEWLINE
            );

            // =====================
            // FARE
            // =====================

            Paragraph fareTitle =
                    new Paragraph(
                            "FARE SUMMARY",
                            headingFont
                    );

            document.add(fareTitle);

            document.add(
                    new Paragraph(
                            "Total Fare : ₹"
                                    + ticket.totalFare(),
                            bodyFont
                    )
            );

            document.add(
                    Chunk.NEWLINE
            );

            // =====================
            // TERMS
            // =====================

            Paragraph termsTitle =
                    new Paragraph(
                            "IMPORTANT TERMS & CONDITIONS",
                            headingFont
                    );

            document.add(termsTitle);

            document.add(
                    new Paragraph(
                            "• Carry valid government photo ID."
                    )
            );

            document.add(
                    new Paragraph(
                            "• Arrive at airport at least 2 hours before departure."
                    )
            );

            document.add(
                    new Paragraph(
                            "• Boarding gate closes 20 minutes before departure."
                    )
            );

            document.add(
                    new Paragraph(
                            "• Ticket is non-transferable."
                    )
            );

            document.add(
                    new Paragraph(
                            "• Dangerous goods are prohibited onboard."
                    )
            );

            document.add(
                    Chunk.NEWLINE
            );

            // =====================
            // FOOTER
            // =====================

            Paragraph footer =
                    new Paragraph(
                            "Thank you for choosing SkyWay Airlines\nwww.skywayairlines.com",
                            bodyFont
                    );

            footer.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(footer);

            document.close();

            return out.toByteArray();

        } catch (Exception e) {

            throw new RuntimeException(
                    "PDF generation failed",
                    e
            );
        }
    }

}