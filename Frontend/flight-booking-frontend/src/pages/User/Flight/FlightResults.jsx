import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../../../components/Navbar";

import { searchFlights } from "../../../api/flightApi";
import { getAllAirports } from "../../../api/airportApi";

import { FaUsers, FaArrowRight } from "react-icons/fa";

function FlightResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const { sourceAirportId, destinationAirportId, departureDate, passengers } =
    location.state || {};

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [airports, setAirports] = useState([]);

  useEffect(() => {
    const loadAirports = async () => {
      try {
        const data = await getAllAirports();

        setAirports(data || []);
      } catch (error) {
        console.error(error);
      }
    };

    loadAirports();
  }, []);
  useEffect(() => {
    const loadFlights = async () => {
      try {
        const data = await searchFlights(
          sourceAirportId,
          destinationAirportId,
          departureDate,
        );

        setFlights(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (sourceAirportId && destinationAirportId) {
      loadFlights();
    }
  }, [sourceAirportId, destinationAirportId, departureDate]);

  if (loading) {
    return (
      <>
        <Navbar />

        <div
  className="
    min-h-screen
    flex
    items-center
    justify-center
    bg-[#FCFAFF]
  "
>
  <div className="text-center">

    <div
      className="
        w-16
        h-16
        border-4
        border-[#B39DDB]
        border-t-[#7E57C2]
        rounded-full
        animate-spin
        mx-auto
      "
    />

    <p
      className="
        mt-4
        text-xl
        font-semibold
        text-[#7E57C2]
      "
    >
      Searching Flights...
    </p>

  </div>
</div>
      </>
    );
  }

  const getAirport = (airportId) => {
    return airports.find(
      (airport) => Number(airport.airportId) === Number(airportId),
    );
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF]">
       <div
  className="
    relative
    overflow-hidden
    bg-gradient-to-r
    from-[#7E57C2]
    via-[#6C4BC4]
    to-[#5E35B1]
    py-20
    text-white
  "
>

  <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

  <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-3xl" />

  <div className="max-w-7xl mx-auto px-6 relative z-10">

    <h1
      className="
        text-5xl
        md:text-6xl
        font-bold
      "
    >
      Available Flights
    </h1>

    <p
      className="
        mt-5
        text-xl
        text-white/90
      "
    >
      Travel Date : {departureDate}
    </p>

    <div className="flex flex-wrap gap-4 mt-5">

      <span
        className="
          px-4
          py-2
          rounded-full
          bg-white/15
        "
      >
        👥 {passengers} Passenger(s)
      </span>

      <span
        className="
          px-4
          py-2
          rounded-full
          bg-white/15
        "
      >
        ✈️ {flights.length} Flights Found
      </span>

    </div>

  </div>

</div>
        <div className="max-w-7xl mx-auto p-6">
          {flights.length === 0 ? (
            <div
  className="
    bg-white
    rounded-[36px]
    p-14
    text-center
    shadow-xl
    border
    border-[#E9E5F5]
  "
>

  <div className="text-7xl">
    ✈️
  </div>

  <h2
    className="
      text-3xl
      font-bold
      mt-4
      text-[#2D2D44]
    "
  >
    No Flights Found
  </h2>

  <p
    className="
      mt-4
      text-[#6B7280]
    "
  >
    No flights available for the
    selected route and date.
  </p>

</div>
          ) : (
            <div className="space-y-6">
              {flights.map((flight) => (
                <div
  key={flight.flightId}
  className="
    bg-white
    rounded-[32px]
    p-8
    border
    border-[#E9E5F5]
    shadow-sm
    hover:shadow-2xl
    hover:-translate-y-1
    transition-all
    duration-300
  "
>
                  <div className="flex flex-col lg:flex-row justify-between gap-6">
                    <div>

  <span
    className="
      px-3
      py-1
      rounded-full
      bg-[#F5F3FF]
      text-[#7E57C2]
      text-sm
      font-semibold
    "
  >
    SKYWAY
  </span>

  <h2
    className="
      text-3xl
      font-bold
      text-[#2D2D44]
      mt-3
    "
  >
    {flight.flightNumber}
  </h2>

  <p className="text-gray-500 mt-2">
    Flight Date : {flight.flightDate}
  </p>

</div>

                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-lg font-bold">
                          {getAirport(flight.sourceAirportId)?.airportCode}
                        </p>

                        <p className="text-xs text-gray-500">
                          {getAirport(flight.sourceAirportId)?.city}
                        </p>

                        <p className="text-sm text-gray-500">
                          {flight.departureTime}
                        </p>
                      </div>

                    <div
  className="
    flex
    flex-col
    items-center
  "
>
  <div
    className="
      h-[2px]
      w-16
      bg-[#7E57C2]
    "
  />

  <FaArrowRight
    className="
      text-[#7E57C2]
      my-2
    "
  />

  <div
    className="
      h-[2px]
      w-16
      bg-[#7E57C2]
    "
  />
</div>

                      <div>
                        <p className="text-lg font-bold">
                          {getAirport(flight.destinationAirportId)?.airportCode}
                        </p>

                        <p className="text-xs text-gray-500">
                          {getAirport(flight.destinationAirportId)?.city}
                        </p>

                        <p className="text-sm text-gray-500">
                          {flight.arrivalTime}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <FaUsers />
                        {flight.availableSeats} Seats Available
                      </div>

                      <div className="mt-2">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            flight.status === "SCHEDULED"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {flight.status}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div
  className="
    text-3xl
    font-bold
    text-[#7E57C2]
  "
>
  {flight.availableSeats}
</div>

<p className="text-sm text-gray-500">
  Available Seats
</p>

<p className="text-sm text-gray-400 mt-1">
  Total Capacity :
  {flight.totalSeats}
</p>

                      <button
  onClick={() =>
    navigate(
      `/seat-selection/${flight.flightId}`,
      {
        state: {
          passengers,
        },
      }
    )
  }
  className="
    mt-5
    px-8
    py-3
    rounded-2xl
    bg-gradient-to-r
    from-[#7E57C2]
    to-[#5E35B1]
    text-white
    font-semibold
    hover:shadow-xl
    hover:scale-105
    transition-all
  "
>
  Continue Booking
</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default FlightResults;
