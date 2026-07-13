package com.flight.Additionalservice.Repository;


import com.flight.Additionalservice.Entity.AdditionalService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdditionalServiceRepository
        extends JpaRepository<AdditionalService, Long> {

    Optional<AdditionalService> findByBookingId(
            Long bookingId
    );

    boolean existsByBookingId(
            Long bookingId
    );
}