package com.example.booking_service.Exception;

public class BookingAlreadyCancelledException extends RuntimeException {

	public BookingAlreadyCancelledException(String message) {
		super(message);
	}
}
