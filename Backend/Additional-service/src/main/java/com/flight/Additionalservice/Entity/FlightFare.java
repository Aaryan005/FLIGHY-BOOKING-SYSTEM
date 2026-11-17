package com.flight.Additionalservice.Entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "flight_fare")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FlightFare {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Source airport is required")
    private String source;

    @NotBlank(message = "Destination airport is required")
    private String destination;

    @NotNull(message = "Base fare is required")
    @DecimalMin(
            value = "0.0",
            inclusive = false,
            message = "Base fare must be greater than 0"
    )
    private BigDecimal baseFare;
}   