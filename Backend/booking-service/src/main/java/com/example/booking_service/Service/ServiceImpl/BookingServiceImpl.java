package com.example.booking_service.Service.ServiceImpl;

import com.example.booking_service.Client.*;
import com.example.booking_service.Dto.*;
import com.example.booking_service.Entity.Booking;
import com.example.booking_service.Entity.BookingStatus;
import com.example.booking_service.Entity.Passenger;
import com.example.booking_service.Entity.SeatStatus;
import com.example.booking_service.Exception.BookingAlreadyCancelledException;
import com.example.booking_service.Exception.BookingNotFoundException;
import com.example.booking_service.Mapper.BookingMapper;
import com.example.booking_service.Mapper.PassengerMapper;
import com.example.booking_service.Repository.BookingRepository;
import com.example.booking_service.Repository.PassengerRepository;
import com.example.booking_service.Service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final PassengerRepository passengerRepository;
    private final BookingMapper bookingMapper;
    private final PassengerMapper passengerMapper;
    private final TicketFeignClient ticketFeignClient;
    private final FlightFeignClient flightFeignClient;
    private final UserFeignClient userFeignClient;
    private final SeatFeignClient seatFeignClient;
    private final FareFeignClient fareFeignClient;


    @Override
    public BookingResponse createBooking(BookingRequest request) {

        userFeignClient.getUserById(
                request.userId()
        );

        FlightResponse flightResponse =
                flightFeignClient.getFlightById(
                        request.flightId()
                );

        for (PassengerRequest passenger :
                request.passengers()) {

            SeatResponse seat =
                    seatFeignClient.getSeatById(
                            passenger.seatId()
                    );

            if (!seat.flightId().equals(
                    request.flightId()
            )) {

                throw new RuntimeException(
                        "Seat does not belong to selected flight"
                );
            }
            if (seat.status() != SeatStatus.AVAILABLE) {

                throw new RuntimeException(
                        "Seat is already booked"
                );
            }
            if (!seat.seatClass().equals(
                    request.seatClass()
            )) {

                throw new RuntimeException(
                        "Seat does not belong to selected class"
                );
            }
        }

        Long seatId =
                request.passengers()
                        .get(0)
                        .seatId();

        FareResponse fareResponse =
                fareFeignClient.calculateFare(

                        new FareRequest(

                                request.flightId(),

                                seatId,

                                request.serviceIds()
                        )
                );

        BigDecimal totalAmount =
                fareResponse.totalFare()
                        .multiply(
                                BigDecimal.valueOf(
                                        request.passengers().size()
                                )
                        );

        Booking booking =
                bookingMapper.toEntity(
                        request,
                        totalAmount
                );

        booking.setBaseFare(
                fareResponse.baseFare()
        );

        booking.setGstAmount(
                fareResponse.gst()
        );

        booking.setTotalAmount(
                totalAmount
        );

        Booking savedBooking =
                bookingRepository.save(booking);

        TicketRequest ticketRequest =
                new TicketRequest(

                        savedBooking.getBookingId(),

                        savedBooking.getTotalAmount()
                );

        TicketResponse ticketResponse =
                ticketFeignClient.generateTicket(
                        ticketRequest
                );

        for (PassengerRequest passengerRequest :
                request.passengers()) {

            seatFeignClient.reserveSeat(

                    new SeatReservationRequest(

                            savedBooking.getBookingId(),

                            savedBooking.getFlightId(),

                            passengerRequest.seatId()
                    )
            );
        }

        List<Passenger> passengers =
                request.passengers()
                        .stream()
                        .map(passengerMapper::toEntity)
                        .toList();

        for (int i = 0; i < passengers.size(); i++) {

            Passenger passenger =
                    passengers.get(i);

            passenger.setBooking(
                    savedBooking
            );

            passenger.setSeatId(

                    request.passengers()
                            .get(i)
                            .seatId()
            );
        }

        passengerRepository.saveAll(
                passengers
        );

        savedBooking.setPassengers(
                passengers
        );

        savedBooking.setStatus(
                BookingStatus.CONFIRMED
        );

        savedBooking =
                bookingRepository.save(
                        savedBooking
                );

        return bookingMapper.toResponse(
                savedBooking
        );
    }

    @Override
    public BookingResponse getBookingById(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                "Booking not found with id : " + bookingId
                        ));

        return bookingMapper.toResponse(booking);
    }

    @Override
    public List<BookingResponse> getAllBookings() {

        return bookingRepository.findAll()
                .stream()
                .map(bookingMapper::toResponse)
                .toList();
    }

    @Override
    public List<BookingResponse> getBookingsByUserId(Long userId) {

        return bookingRepository.findByUserId(userId)
                .stream()
                .map(bookingMapper::toResponse)
                .toList();
    }

    @Override
    public BookingResponse cancelBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new BookingNotFoundException(
                                "Booking not found with id : " + bookingId
                        ));

        if (booking.getStatus() ==
                BookingStatus.CANCELLED) {

            throw new BookingAlreadyCancelledException(
                    "Booking already cancelled"
            );
        }

        TicketResponse ticket =
                ticketFeignClient.getTicketByBookingId(
                        bookingId
                );

        ticketFeignClient.cancelTicket(
                ticket.ticketId()
        );

        for (Passenger passenger :
                booking.getPassengers()) {

            seatFeignClient.releaseSeat(

                    new SeatReleaseRequest(

                            bookingId,

                            passenger.getSeatId()
                    )
            );
        }

        booking.setStatus(BookingStatus.CANCELLED);

        Booking updatedBooking =
                bookingRepository.save(booking);

        return bookingMapper.toResponse(updatedBooking);
    }

    @Override
    public BookingResponse getBookingByReference(
            String bookingReference) {

        Booking booking =
                bookingRepository
                        .findByBookingReference(
                                bookingReference
                        )
                        .orElseThrow(() ->
                                new BookingNotFoundException(
                                        "Booking not found with reference : "
                                                + bookingReference
                                ));

        return bookingMapper.toResponse(
                booking
        );
    }

    private String generateBookingReference() {
        return "BK" + System.currentTimeMillis();
    }
}