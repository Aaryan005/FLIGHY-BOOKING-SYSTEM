package com.flight.ticketService.Util;

import java.util.Random;

public class PnrGeneratorUtil {

    private static final Random RANDOM = new Random();

    public static String generatePNR() {

        int number = 100000 + RANDOM.nextInt(900000);

        return "PNR" + number;
    }

}
