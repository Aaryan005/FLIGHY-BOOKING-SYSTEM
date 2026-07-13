package com.flight.ticketService.Exception;

public class TicketAlreadyExistsException extends RuntimeException {

	public TicketAlreadyExistsException(String message) {
		super(message);
	}
}
