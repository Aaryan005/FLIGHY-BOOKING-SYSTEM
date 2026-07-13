package com.flight.Additionalservice.Service;

import com.flight.Additionalservice.Dto.AdditionalServiceResponse;
import com.flight.Additionalservice.Dto.AdditionalServiceRequest;

public interface AdditionalServices {

    AdditionalServiceResponse createAdditionalService(
            AdditionalServiceRequest request
    );

    AdditionalServiceResponse getAdditionalServiceByBookingId(
            Long bookingId
    );

    void deleteAdditionalService(
            Long bookingId
    );
}