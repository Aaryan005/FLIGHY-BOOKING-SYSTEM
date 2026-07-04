package com.flight.flightservice.Exception;

public class FareCalendarNotFoundException extends RuntimeException {

    public FareCalendarNotFoundException(String message) {
        super(message);
    }
}