package com.flight.MasterService.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "flight_schedule")
@Getter
@Setter
public class FlightSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long scheduleId;

    @Column(unique = true, nullable = false)
    private String flightNumber;

    private Long routeId;

    private Long aircraftId;

    private String departureTime;

    private String arrivalTime;

    private String operatingDays;

    private Boolean active;
}
