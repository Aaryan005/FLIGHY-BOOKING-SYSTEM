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
import java.util.stream.Collectors;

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


    private BookingResponse buildBookingResponse(
            Booking booking
    ) {

        FlightResponse flight =
                flightFeignClient.getFlightById(
                        booking.getFlightId()
                );

        List<PassengerResponse> passengers =
                booking.getPassengers()
                        .stream()
                        .map(passengerMapper::toResponse)
                        .toList();

        return new BookingResponse(

                booking.getBookingId(),

                booking.getBookingReference(),

                booking.getUserId(),

                booking.getFlightId(),

                flight.flightNumber(),

                flight.sourceCity(),

                flight.destinationCity(),

                flight.flightDate(),

                booking.getSeatIds(),

                booking.getNumberOfPassengers(),

                booking.getBookingDate(),

                booking.getBaseFare(),

                booking.getGstAmount(),

                booking.getTotalAmount(),

                booking.getStatus(),

                passengers,

                booking.getCreatedAt(),

                booking.getUpdatedAt()
        );
    }


    @Override
    public BookingResponse createBooking(BookingRequest request) {

        if (request.passengers().size()
                != request.numberOfPassengers()) {

            throw new RuntimeException(
                    "Passenger count mismatch");
        }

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
            System.out.println("Seat ID = " + seat.seatId());
            System.out.println("Flight ID = " + seat.flightId());
            System.out.println("Seat Number = " + seat.seatNumber());
            System.out.println("Seat Status = " + seat.seatStatus());
            System.out.println("Expected Status = " + SeatStatus.AVAILABLE);

            if (seat.seatStatus() != SeatStatus.AVAILABLE) {

                throw new RuntimeException(
                        "Seat is already booked. Current Status = "
                                + seat.seatStatus()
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

        booking.setSeatIds(
                request.passengers()
                        .stream()
                        .map(PassengerRequest::seatId)
                        .collect(Collectors.toList())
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
        bookingRepository.flush();





        List<Passenger> passengers =
                request.passengers()
                        .stream()
                        .map(passengerMapper::toEntity)
                        .collect(Collectors.toList());

        for (int i = 0; i < passengers.size(); i++) {

            Passenger passenger =
                    passengers.get(i);

            Long seatIdForPassenger =
                    request.passengers()
                            .get(i)
                            .seatId();

            SeatResponse seat =
                    seatFeignClient.getSeatById(
                            seatIdForPassenger
                    );

            passenger.setBooking(
                    savedBooking
            );

            passenger.setSeatId(
                    seatIdForPassenger
            );

            passenger.setSeatNumber(
                    seat.seatNumber()
            );

            System.out.println(
                    "Saving Seat Number = "
                            + seat.seatNumber()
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
        try {

            TicketRequest ticketRequest =
                    new TicketRequest(

                            savedBooking.getBookingId(),

                            savedBooking.getTotalAmount()
                    );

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

            flightFeignClient.decreaseAvailableSeats(

                    request.flightId(),

                    request.numberOfPassengers()
            );

        } catch (Exception e) {

            for (PassengerRequest passengerRequest :
                    request.passengers()) {

                try {

                    seatFeignClient.releaseSeat(

                            new SeatReleaseRequest(

                                    savedBooking.getBookingId(),

                                    passengerRequest.seatId()
                            )
                    );

                } catch (Exception ignored) {

                }
            }

            throw new RuntimeException(
                    "Booking processing failed",
                    e
            );
        }


        return buildBookingResponse(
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

        return buildBookingResponse(booking);
    }

    @Override
    public List<BookingResponse> getAllBookings() {

        return bookingRepository.findAll()
                .stream()
                .map(this::buildBookingResponse)
                .toList();
    }

    @Override
    public List<BookingResponse> getBookingsByUserId(Long userId) {

        return bookingRepository.findByUserId(userId)
                .stream()
                .map(this::buildBookingResponse)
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

        flightFeignClient.increaseAvailableSeats(
                booking.getFlightId(),
                booking.getNumberOfPassengers()
        );

        booking.setStatus(BookingStatus.CANCELLED);

        Booking updatedBooking =
                bookingRepository.save(booking);

        return buildBookingResponse(updatedBooking);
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

        return buildBookingResponse(
                booking
        );
    }

    private String generateBookingReference() {
        return "BK" + System.currentTimeMillis();
    }
}