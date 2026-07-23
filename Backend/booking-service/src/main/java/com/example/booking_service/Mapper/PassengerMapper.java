package com.example.booking_service.Mapper;

import com.example.booking_service.Dto.PassengerRequest;
import com.example.booking_service.Dto.PassengerResponse;
import com.example.booking_service.Entity.Passenger;
import org.springframework.stereotype.Component;

@Component
public class PassengerMapper {

    public Passenger toEntity(
            PassengerRequest request) {

        Passenger passenger = new Passenger();

        passenger.setFirstName(request.firstName());
        passenger.setLastName(request.lastName());
        passenger.setAge(request.age());
        passenger.setGender(request.gender());
        passenger.setSeatId(request.seatId());
        passenger.setSeatNumber(request.seatNumber());

        return passenger;
    }

    public PassengerResponse toResponse(
            Passenger passenger
    ) {

        System.out.println(
                "Passenger = "
                        + passenger.getFirstName()
                        + " Seat Number = "
                        + passenger.getSeatNumber()
        );

        return new PassengerResponse(
                passenger.getPassengerId(),
                passenger.getFirstName(),
                passenger.getLastName(),
                passenger.getAge(),
                passenger.getGender(),
                passenger.getSeatId(),
                passenger.getSeatNumber()
        );
    }
}