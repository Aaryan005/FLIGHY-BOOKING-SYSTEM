package com.flight.MasterService.Entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "aircraft")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Aircraft {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long aircraftId;

    @Column(unique = true, nullable = false)
    private String aircraftCode;

    @Column(nullable = false)
    private String model;

    private Integer totalSeats;

    private Integer firstClassSeats;

    private Integer businessSeats;

    private Integer premiumEconomySeats;

    private Integer economySeats;

    private String seatLayout;

    private Boolean active;
}