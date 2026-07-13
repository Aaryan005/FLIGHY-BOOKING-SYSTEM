package com.flight.Additionalservice.Exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(
            AdditionalServiceNotFoundException.class
    )
    public ResponseEntity<String>
    handleAdditionalServiceNotFoundException(
            AdditionalServiceNotFoundException ex) {

        return ResponseEntity.status(
                        HttpStatus.NOT_FOUND)
                .body(ex.getMessage());
    }

    @ExceptionHandler(
            AdditionalServiceAlreadyExistsException.class
    )
    public ResponseEntity<String>
    handleAdditionalServiceAlreadyExistsException(
            AdditionalServiceAlreadyExistsException ex) {

        return ResponseEntity.status(
                        HttpStatus.CONFLICT)
                .body(ex.getMessage());
    }

    @ExceptionHandler(
            ServiceNotFoundException.class
    )
    public ResponseEntity<String>
    handleServicePricingNotFoundException(
            ServiceNotFoundException ex) {

        return ResponseEntity.status(
                        HttpStatus.NOT_FOUND)
                .body(ex.getMessage());
    }

    @ExceptionHandler(
            AirportChargeNotFoundException.class
    )
    public ResponseEntity<String>
    handleAirportChargeNotFoundException(
            AirportChargeNotFoundException ex) {

        return ResponseEntity.status(
                        HttpStatus.NOT_FOUND)
                .body(ex.getMessage());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String>
    handleException(Exception ex) {

        return ResponseEntity.status(
                        HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ex.getMessage());
    }
}