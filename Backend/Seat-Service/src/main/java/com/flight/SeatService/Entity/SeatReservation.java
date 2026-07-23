package com.flight.SeatService.Entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "seat_reservations",
        uniqueConstraints = {
                @UniqueConstraint(
                        columnNames = {
                                "bookingId",
                                "seatNumber"
                        }
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SeatReservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reservationId;

    @Column(nullable = false)
    private Long bookingId;

    @Column(nullable = false)
    private Long flightId;

    @Column(nullable = false)
    private Long seatId;

    @Column(nullable = false)
    private String seatNumber;

    @Column(nullable = false)
    private LocalDateTime reservationDate;

    private LocalDateTime expiresAt;

    @PrePersist
    public void prePersist() {

        if (reservationDate == null) {
            reservationDate = LocalDateTime.now();
        }

        expiresAt =
        reservationDate.plusMinutes(15);
    }
}