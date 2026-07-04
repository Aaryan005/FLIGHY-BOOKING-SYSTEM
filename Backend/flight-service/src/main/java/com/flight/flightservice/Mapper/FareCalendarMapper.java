package com.flight.flightservice.Mapper;

import com.flight.flightservice.Dto.FareCalendarRequest;
import com.flight.flightservice.Dto.FareCalendarResponse;
import com.flight.flightservice.Entity.FareCalendar;

public class FareCalendarMapper {

    public static FareCalendar toEntity(FareCalendarRequest request) {

        FareCalendar fareCalendar = new FareCalendar();

        fareCalendar.setTravelDate(request.travelDate());
        fareCalendar.setLowestPrice(request.lowestPrice());

        return fareCalendar;
    }

    public static FareCalendarResponse toResponse(
            FareCalendar fareCalendar) {

        return new FareCalendarResponse(

                fareCalendar.getFareId(),

                fareCalendar.getSourceAirport().getAirportCode(),
                fareCalendar.getDestinationAirport().getAirportCode(),

                fareCalendar.getSourceAirport().getCity(),
                fareCalendar.getDestinationAirport().getCity(),

                fareCalendar.getTravelDate(),

                fareCalendar.getLowestPrice()
        );
    }
}