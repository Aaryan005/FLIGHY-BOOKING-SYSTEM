package com.flight.flightservice.Exception;


public class AirportNotFoundException extends RuntimeException {
    public AirportNotFoundException(String message){
        super(message);
    }
}
