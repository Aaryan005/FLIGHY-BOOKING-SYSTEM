package com.flight.Additionalservice.Service.ServiceImpl;

import com.flight.Additionalservice.Dto.AdditionalServiceRequest;
import com.flight.Additionalservice.Dto.AdditionalServiceResponse;
import com.flight.Additionalservice.DtoMapper.AdditionalServiceMapper;
import com.flight.Additionalservice.Entity.AdditionalService;
import com.flight.Additionalservice.Entity.MealType;
import com.flight.Additionalservice.Entity.ServiceCode;
import com.flight.Additionalservice.Exception.AdditionalServiceAlreadyExistsException;
import com.flight.Additionalservice.Exception.AdditionalServiceNotFoundException;
import com.flight.Additionalservice.Exception.ServiceNotFoundException;
import com.flight.Additionalservice.Repository.AdditionalServiceRepository;
import com.flight.Additionalservice.Repository.ServicePricingRepository;
import com.flight.Additionalservice.Service.AdditionalServices;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class AdditionalServiceImpl
        implements AdditionalServices {

    private final AdditionalServiceRepository additionalServiceRepository;

    private final AdditionalServiceMapper additionalServiceMapper;

    private final ServicePricingRepository servicePricingRepository;

    @Override
    public AdditionalServiceResponse createAdditionalService(
            AdditionalServiceRequest request) {

        if (additionalServiceRepository.existsByBookingId(
                request.bookingId())) {

            throw new AdditionalServiceAlreadyExistsException(
                    "Additional service already exists for booking id : "
                            + request.bookingId()
            );
        }

        AdditionalService additionalService =
                additionalServiceMapper.toEntity(request);

        BigDecimal totalCharges =
                calculateAdditionalCharges(request);

        additionalService.setTotalAdditionalCharges(
                totalCharges
        );

        AdditionalService savedService =
                additionalServiceRepository.save(
                        additionalService
                );

        return additionalServiceMapper.toResponse(
                savedService
        );
    }

    @Override
    public AdditionalServiceResponse getAdditionalServiceByBookingId(
            Long bookingId) {

        AdditionalService additionalService =
                additionalServiceRepository
                        .findByBookingId(bookingId)
                        .orElseThrow(() ->
                                new AdditionalServiceNotFoundException(
                                        "Additional service not found for booking id : "
                                                + bookingId
                                ));

        return additionalServiceMapper.toResponse(
                additionalService
        );
    }

    @Override
    public void deleteAdditionalService(
            Long bookingId) {

        AdditionalService additionalService =
                additionalServiceRepository
                        .findByBookingId(bookingId)
                        .orElseThrow(() ->
                                new AdditionalServiceNotFoundException(
                                        "Additional service not found for booking id : "
                                                + bookingId
                                ));

        additionalServiceRepository.delete(
                additionalService
        );
    }

    private BigDecimal calculateAdditionalCharges(
            AdditionalServiceRequest request) {

        BigDecimal totalCharges = BigDecimal.ZERO;

        // Meal Charges
        if (request.mealType() == MealType.VEG) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.VEG_MEAL)
            );
        }
        else if (request.mealType() == MealType.JAIN) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.JAIN_MEAL)
            );
        }
        else if (request.mealType() == MealType.NON_VEG) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.NON_VEG_MEAL)
            );
        }
        else if (request.mealType() == MealType.PREMIUM_MEAL) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.PREMIUM_MEAL)
            );
        }
        else if (request.mealType() == MealType.DIET) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.DIET)
            );
        }

        // Baggage Charges
        BigDecimal baggageCharge =
                getPrice(ServiceCode.EXTRA_BAGGAGE_PER_KG)
                        .multiply(
                                BigDecimal.valueOf(
                                        request.extraBaggageKg()
                                )
                        );

        totalCharges = totalCharges.add(
                baggageCharge
        );

        // Travel Insurance Charges
        if (request.travelInsurance()) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.TRAVEL_INSURANCE)
            );
        }

        // Priority Boarding Charges
        if (request.priorityBoarding()) {

            totalCharges = totalCharges.add(
                    getPrice(ServiceCode.PRIORITY_BOARDING)
            );
        }

        return totalCharges;
    }

    private BigDecimal getPrice(
            ServiceCode serviceCode) {

        return servicePricingRepository
                .findByServiceCode(serviceCode)
                .orElseThrow(() ->
                        new ServiceNotFoundException(
                                "Price not configured for : "
                                        + serviceCode
                        ))
                .getPrice();
    }
}