package com.flight.flightservice.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;


@Entity
@Table(name = "fare_calendar")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FareCalendar {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long fareId;

    @ManyToOne
    @JoinColumn(name = "source_airport_id", nullable = false)
    private Airport sourceAirport;

    @ManyToOne
    @JoinColumn(name = "destination_airport_id", nullable = false)
    private Airport destinationAirport;


    @Column(nullable = false)
    private LocalDate travelDate;

    @Column(nullable = false)
    private BigDecimal lowestPrice;
}