package com.flight.SeatService.Exception;

public class SeatNotFoundException extends RuntimeException {

	public SeatNotFoundException(String message) {
		super(message);
	}
}
