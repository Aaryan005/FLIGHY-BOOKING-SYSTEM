package com.flight.flightservice.Service.ServiceImpl;

import com.flight.flightservice.Client.MasterServiceClient;
import com.flight.flightservice.Client.SeatClient;
import com.flight.flightservice.Dto.AircraftResponse;
import com.flight.flightservice.Dto.RouteResponse;
import com.flight.flightservice.Dto.ScheduleResponse;
import com.flight.flightservice.Entity.Flight;
import com.flight.flightservice.Entity.FlightStatus;
import com.flight.flightservice.Repository.FlightRepository;
import com.flight.flightservice.Service.FlightGenerationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.*;
import java.time.format.TextStyle;
import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class FlightGenerationServiceImpl
        implements FlightGenerationService {

    private final MasterServiceClient masterServiceClient;
    private final FlightRepository flightRepository;
    private final SeatClient seatClient;

    @Override
    public void generateFlights() {

        List<ScheduleResponse> schedules =
                masterServiceClient.getAllSchedules();

        LocalDate today = LocalDate.now();

        for (int day = 0; day < 30; day++) {

            LocalDate flightDate =
                    today.plusDays(day);

            String dayName =
                    flightDate
                            .getDayOfWeek()
                            .getDisplayName(
                                    TextStyle.SHORT,
                                    Locale.ENGLISH
                            )
                            .toUpperCase();

            for (ScheduleResponse schedule : schedules) {

                if (!Boolean.TRUE.equals(
                        schedule.active())) {
                    continue;
                }

                if (!schedule.operatingDays()
                        .toUpperCase()
                        .contains(dayName)) {
                    continue;
                }

                boolean exists =
                        flightRepository
                                .existsByScheduleIdAndFlightDate(
                                        schedule.scheduleId(),
                                        flightDate
                                );

                if (exists) {
                    continue;
                }

                RouteResponse route =
                        masterServiceClient
                                .getRouteById(
                                        schedule.routeId()
                                );

                AircraftResponse aircraft =
                        masterServiceClient
                                .getAircraftById(
                                        schedule.aircraftId()
                                );

                LocalTime departureTime =
                        LocalTime.parse(
                                schedule.departureTime()
                        );

                LocalTime arrivalTime =
                        LocalTime.parse(
                                schedule.arrivalTime()
                        );

                LocalDateTime departureDateTime =
                        LocalDateTime.of(
                                flightDate,
                                departureTime
                        );

                LocalDateTime arrivalDateTime =
                        LocalDateTime.of(
                                flightDate,
                                arrivalTime
                        );

                if (arrivalTime.isBefore(
                        departureTime)) {

                    arrivalDateTime =
                            arrivalDateTime
                                    .plusDays(1);
                }

                Flight flight =
                        new Flight();

                flight.setFlightNumber(
                        schedule.flightNumber()
                );

                flight.setScheduleId(
                        schedule.scheduleId()
                );

                flight.setRouteId(
                        schedule.routeId()
                );

                flight.setAircraftId(
                        schedule.aircraftId()
                );

                flight.setSourceAirportId(
                        route.sourceAirportId()
                );

                flight.setDestinationAirportId(
                        route.destinationAirportId()
                );

                flight.setFlightDate(
                        flightDate
                );

                flight.setDepartureTime(
                        departureDateTime
                );

                flight.setArrivalTime(
                        arrivalDateTime
                );

                flight.setTotalSeats(
                        aircraft.totalSeats()
                );

                flight.setAvailableSeats(
                        aircraft.totalSeats()
                );

                flight.setBookedSeats(0);

                flight.setBaseFare(
                        BigDecimal.valueOf(5000)
                );

                flight.setStatus(
                        FlightStatus.SCHEDULED
                );

                flight.setActive(true);

                Flight savedFlight =
                        flightRepository.save(
                                flight
                        );

                try {

                    seatClient.generateSeats(
                            savedFlight.getFlightId()
                    );

                } catch (Exception e) {

                    savedFlight.setActive(false);

                    flightRepository.save(savedFlight);

                    System.out.println(
                            "Seat generation failed. Flight deactivated. Flight ID : "
                                    + savedFlight.getFlightId()
                    );

                    System.out.println(
                            "Error : " + e.getMessage()
                    );
                }
            }
        }
    }
}