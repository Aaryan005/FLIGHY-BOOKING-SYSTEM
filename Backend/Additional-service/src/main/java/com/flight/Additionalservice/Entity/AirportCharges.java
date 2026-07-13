package com.flight.Additionalservice.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "airport_charges")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AirportCharges {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String airportCode;

    private BigDecimal charge;
}