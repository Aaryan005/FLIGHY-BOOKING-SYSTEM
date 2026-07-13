package com.flight.Additionalservice.DtoMapper;


import com.flight.Additionalservice.Dto.AdditionalServiceRequest;
import com.flight.Additionalservice.Dto.AdditionalServiceResponse;
import com.flight.Additionalservice.Entity.AdditionalService;
import org.springframework.stereotype.Component;

@Component
public class AdditionalServiceMapper {

    public AdditionalService toEntity(
            AdditionalServiceRequest request
    ) {

        AdditionalService service =
                new AdditionalService();

        service.setBookingId(
                request.bookingId()
        );

        service.setMealType(
                request.mealType()
        );

        service.setExtraBaggageKg(
                request.extraBaggageKg()
        );

        service.setTravelInsurance(
                request.travelInsurance()
        );

        service.setPriorityBoarding(
                request.priorityBoarding()
        );

        return service;
    }

    public AdditionalServiceResponse toResponse(
            AdditionalService service
    ) {

        return new AdditionalServiceResponse(
                service.getServiceId(),
                service.getBookingId(),
                service.getMealType(),
                service.getExtraBaggageKg(),
                service.getTravelInsurance(),
                service.getPriorityBoarding(),
                service.getTotalAdditionalCharges()
        );
    }
}