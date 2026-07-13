package com.flight.Additionalservice.Exception;

public class ServiceNotFoundException extends RuntimeException {

	public ServiceNotFoundException(String message) {
		super(message);
	}
}
