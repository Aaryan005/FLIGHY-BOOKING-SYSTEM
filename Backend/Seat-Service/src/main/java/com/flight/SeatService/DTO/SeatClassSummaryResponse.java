package com.flight.SeatService.DTO;

import java.util.List;

public record SeatClassSummaryResponse(

        List<ClassAvailabilityResponse> classes

) {
}
