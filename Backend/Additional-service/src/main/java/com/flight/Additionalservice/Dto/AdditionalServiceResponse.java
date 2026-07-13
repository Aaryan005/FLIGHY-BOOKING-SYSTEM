package com.flight.Additionalservice.Dto;

import com.flight.Additionalservice.Entity.MealType;

import java.math.BigDecimal;

public record AdditionalServiceResponse(

        Long serviceId,

        Long bookingId,

        MealType mealType,

        Integer extraBaggageKg,

        Boolean travelInsurance,

        Boolean priorityBoarding,

        BigDecimal totalAdditionalCharges

) {
}