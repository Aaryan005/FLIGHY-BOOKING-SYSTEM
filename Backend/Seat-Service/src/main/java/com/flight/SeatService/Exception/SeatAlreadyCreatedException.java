package com.flight.SeatService.Exception;

public class SeatAlreadyCreatedException extends RuntimeException {

	public SeatAlreadyCreatedException(String message) {
		super(message);
	}
}
