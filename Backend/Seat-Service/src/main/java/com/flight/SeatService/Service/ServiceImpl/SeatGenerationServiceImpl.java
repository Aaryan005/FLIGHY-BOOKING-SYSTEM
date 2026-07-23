package com.flight.SeatService.Service.ServiceImpl;

import com.flight.SeatService.Client.FlightClient;
import com.flight.SeatService.Client.MasterClient;
import com.flight.SeatService.DTO.AircraftResponse;
import com.flight.SeatService.DTO.FlightResponse;
import com.flight.SeatService.Entity.Seat;
import com.flight.SeatService.Entity.SeatClass;
import com.flight.SeatService.Entity.SeatStatus;
import com.flight.SeatService.Entity.SeatType;
import com.flight.SeatService.Repository.SeatRepository;
import com.flight.SeatService.Service.SeatGenerationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class SeatGenerationServiceImpl
        implements SeatGenerationService {

    private final SeatRepository seatRepository;
    private final FlightClient flightClient;
    private final MasterClient masterClient;

    @Override
    public void generateSeats(Long flightId) {

        if (seatRepository.existsByFlightId(flightId)) {
            return;
        }

        FlightResponse flight =
                flightClient.getFlightById(flightId);

        AircraftResponse aircraft =
                masterClient.getAircraftById(
                        flight.aircraftId());

        int firstSeats =
                aircraft.firstClassSeats();

        int businessSeats =
                aircraft.businessSeats();

        int premiumSeats =
                aircraft.premiumEconomySeats();

        int economySeats =
                aircraft.economySeats();

        String[] seatLetters =
                getSeatLetters(
                        aircraft.seatLayout());

        int seatCounter = 1;

        seatCounter = generateCabin(
                flightId,
                SeatClass.FIRST_CLASS,
                firstSeats,
                seatLetters,
                seatCounter);

        seatCounter = generateCabin(
                flightId,
                SeatClass.BUSINESS,
                businessSeats,
                seatLetters,
                seatCounter);

        seatCounter = generateCabin(
                flightId,
                SeatClass.PREMIUM_ECONOMY,
                premiumSeats,
                seatLetters,
                seatCounter);

        generateCabin(
                flightId,
                SeatClass.ECONOMY,
                economySeats,
                seatLetters,
                seatCounter);
    }

    private int generateCabin(
            Long flightId,
            SeatClass seatClass,
            int totalSeats,
            String[] seatLetters,
            int startSeatNumber) {

        int seatCreated = 0;
        int rowNumber = startSeatNumber;

        while (seatCreated < totalSeats) {

            for (String letter : seatLetters) {

                if (seatCreated >= totalSeats) {
                    break;
                }

                Seat seat = new Seat();

                seat.setFlightId(flightId);

                seat.setSeatNumber(
                        rowNumber + letter);

                seat.setSeatClass(seatClass);

                seat.setSeatType(
                        getSeatType(
                                letter,
                                seatLetters));

                seat.setSeatStatus(
                        SeatStatus.AVAILABLE);

                seat.setSeatPrice(
                        getSeatPrice(seatClass));

                seatRepository.save(seat);

                seatCreated++;
            }

            rowNumber++;
        }

        return rowNumber;
    }

    private String[] getSeatLetters(
            String layout) {

        return switch (layout) {

            case "2-2" ->
                    new String[]{"A", "B", "C", "D"};

            case "3-3" ->
                    new String[]{"A", "B", "C", "D", "E", "F"};

            case "3-4-3" ->
                    new String[]{
                            "A", "B", "C",
                            "D", "E", "F", "G",
                            "H", "J", "K"
                    };

            default ->
                    new String[]{
                            "A", "B", "C",
                            "D", "E", "F"
                    };
        };
    }

    private SeatType getSeatType(
            String letter,
            String[] seatLetters) {

        if (letter.equals(seatLetters[0]) ||
                letter.equals(
                        seatLetters[
                                seatLetters.length - 1])) {

            return SeatType.WINDOW;
        }

        if (letter.equals("C")
                || letter.equals("D")
                || letter.equals("G")
                || letter.equals("H")) {

            return SeatType.AISLE;
        }

        return SeatType.MIDDLE;
    }

    private BigDecimal getSeatPrice(
            SeatClass seatClass) {

        return switch (seatClass) {

            case FIRST_CLASS ->
                    BigDecimal.valueOf(10000);

            case BUSINESS ->
                    BigDecimal.valueOf(7000);

            case PREMIUM_ECONOMY ->
                    BigDecimal.valueOf(5000);

            case ECONOMY ->
                    BigDecimal.valueOf(3000);
        };
    }
}