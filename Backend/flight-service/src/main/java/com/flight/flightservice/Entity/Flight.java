package com.flight.flightservice.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "flights",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_schedule_flight_date",
                        columnNames = {
                                "schedule_id",
                                "flight_date"
                        }
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long flightId;

    private String flightNumber;

    private Long scheduleId;

    private Long routeId;

    private Long aircraftId;

    private Long sourceAirportId;

    private Long destinationAirportId;

    private LocalDate flightDate;

    private LocalDateTime departureTime;

    private LocalDateTime arrivalTime;

    private Integer totalSeats;

    private Integer availableSeats;

    private Integer bookedSeats;

    private BigDecimal baseFare;

    @Enumerated(EnumType.STRING)
    private FlightStatus status;

    private Boolean active;
}