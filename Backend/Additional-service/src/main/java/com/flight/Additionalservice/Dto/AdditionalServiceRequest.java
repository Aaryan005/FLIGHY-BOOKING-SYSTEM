package com.flight.Additionalservice.Dto;



import com.flight.Additionalservice.Entity.MealType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record AdditionalServiceRequest(

        @NotNull(message = "Booking ID is required")
        Long bookingId,

        @NotNull(message = "Meal type is required")
        MealType mealType,

        @NotNull(message = "Extra baggage is required")
        @Min(value = 0, message = "Extra baggage cannot be negative")
        Integer extraBaggageKg,

        @NotNull(message = "Travel insurance selection is required")
        Boolean travelInsurance,

        @NotNull(message = "Priority boarding selection is required")
        Boolean priorityBoarding

) {
}