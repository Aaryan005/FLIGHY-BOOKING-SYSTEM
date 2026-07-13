package com.flight.ticketService.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "tickets")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Ticket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long ticketId;

    @Column(nullable = false)
    private Long bookingId;

    @Column(nullable = false, unique = true)
    private String pnrNumber;

    @Column(nullable = false)
    private LocalDateTime issueDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TicketStatus ticketStatus;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalFare;

    @PrePersist
    public void onCreate() {

        if (issueDate == null) {
            issueDate = LocalDateTime.now();
        }

        if (ticketStatus == null) {
            ticketStatus = TicketStatus.GENERATED;
        }
    }

}
