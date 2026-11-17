import { useEffect, useState } from "react";

import { getAllFlights } from "../../../api/flightApi";

import { getSeatsByFlight, getSeatSummary } from "../../../api/seatApi";

import { getAllAirports } from "../../../api/airportApi";

function AdminSeats() {
  const [flights, setFlights] = useState([]);

  const [selectedFlight, setSelectedFlight] = useState("");

  const [seats, setSeats] = useState([]);

  const [summary, setSummary] = useState(null);

  const [airports, setAirports] = useState([]);

  const [selectedClass, setSelectedClass] = useState("ALL");

  //   const loadFlights =
  //     async () => {
  //       try {

  //         const response =
  //           await getAllFlights();

  //         setFlights(
  //           response.data || []
  //         );

  //       } catch (error) {
  //         console.error(error);
  //       }
  //     };

  //       useEffect(() => {
  //     loadFlights();
  //   }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const flightsData = await getAllFlights();

        const airportsData = await getAllAirports();

        console.log("Flights Data:", flightsData);

        console.log("Airports Data:", airportsData);

        setFlights(Array.isArray(flightsData) ? flightsData : []);

        setAirports(Array.isArray(airportsData) ? airportsData : []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const getAirport = (airportId) => {
    if (!Array.isArray(airports)) {
      return null;
    }

    return airports.find(
      (airport) => Number(airport.airportId) === Number(airportId),
    );
  };

  const handleFlightChange = async (e) => {
    console.log("DROPDOWN CHANGED");
    const flightId = e.target.value;

    setSelectedFlight(flightId);

    if (!flightId) {
      setSeats([]);
      setSummary(null);
      return;
    }

    try {
      const seatData = await getSeatsByFlight(flightId);

      console.log("Seat Data:", seatData);

      setSeats(seatData || []);

      const summaryData = await getSeatSummary(flightId);

      console.log("Summary Data:", summaryData);

      setSummary(summaryData);
    } catch (error) {
      console.error(error);

      setSeats([]);
      setSummary(null);
    }
  };

  const getSeatColor = (status) => {
    switch (status) {
      case "AVAILABLE":
        return "bg-green-500";

      case "RESERVED":
        return "bg-yellow-500";

      case "BOOKED":
        return "bg-red-500";

      default:
        return "bg-gray-500";
    }
  };
  console.log("Flights:", flights);
  console.log("Seats:", seats);

  console.log("Summary:", summary);

  const filteredSeats =
    selectedClass === "ALL"
      ? seats
      : seats.filter((seat) => seat.seatClass === selectedClass);

  const sortedSeats = [...filteredSeats].sort((a, b) =>
    a.seatNumber.localeCompare(b.seatNumber, undefined, { numeric: true }),
  );

  const availableSeats = seats.filter(
  (seat) => seat.seatStatus === "AVAILABLE",
).length;

const reservedSeats = seats.filter(
  (seat) => seat.seatStatus === "RESERVED",
).length;

const bookedSeats = seats.filter(
  (seat) => seat.seatStatus === "BOOKED"
).length;

  return (
    <div>
      <div className="mb-8">
        <h1
          className="
            text-4xl
            font-bold
            text-[#7E57C2]
          "
        >
          Seat Management
        </h1>
      </div>

      <div
        className="
          bg-white
          rounded-3xl
          p-6
          shadow-sm
          mb-6
        "
      >
        <select
          value={selectedFlight}
          onChange={handleFlightChange}
          className="
            w-full
            p-3
            border
            rounded-xl
          "
        >
          <option value="">Select Flight</option>

          {flights.map((flight) => {
            const sourceAirport = getAirport(flight.sourceAirportId);

            const destinationAirport = getAirport(flight.destinationAirportId);

            return (
              <option key={flight.flightId} value={flight.flightId}>
                {flight.flightNumber}
                {" | "}
                {sourceAirport?.airportCode || "N/A"} (
                {sourceAirport?.city ||
                  sourceAirport?.airportCity ||
                  sourceAirport?.cityName ||
                  sourceAirport?.airportName ||
                  "Unknown"}
                ){" → "}
                {destinationAirport?.airportCode || "N/A"} (
                {destinationAirport?.city ||
                  destinationAirport?.airportCity ||
                  destinationAirport?.cityName ||
                  destinationAirport?.airportName ||
                  "Unknown"}
                ){" | "}
                {flight.departureTime?.substring(0, 10)}
              </option>
            );
          })}
        </select>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow">
          <h3>Total Seats</h3>
          <p className="text-3xl font-bold">{seats.length}</p>
        </div>

        <div className="bg-green-50 rounded-2xl p-5">
          <h3>Available</h3>
          <p className="text-3xl font-bold text-green-600">{availableSeats}</p>
        </div>

        <div className="bg-yellow-50 rounded-2xl p-5">
          <h3>Reserved</h3>
          <p className="text-3xl font-bold text-yellow-600">{reservedSeats}</p>
        </div>

        <div className="bg-red-50 rounded-2xl p-5">
          <h3>Booked</h3>
          <p className="text-3xl font-bold text-red-600">{bookedSeats}</p>
        </div>
      </div>

      <div
        className="
          bg-white
          rounded-3xl
          p-6
          shadow-sm
        "
      >
        <div className="flex gap-6 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-500" />
            Available
          </div>

          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-500" />
            Reserved
          </div>

          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-500" />
            Booked
          </div>
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          {["ALL", "ECONOMY", "BUSINESS","PREMIUM_ECONOMY", "FIRST_CLASS"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedClass(type)}
              className={`px-4 py-2 rounded-xl transition ${
                selectedClass === type
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              {type.replace("_", " ")}
            </button>
          ))}
        </div>

        {summary && (
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 p-5 rounded-2xl">
              <h3 className="font-semibold">Economy</h3>

              <p className="text-3xl font-bold text-green-600">
                {summary.economyCount}
              </p>
            </div>

            <div className="bg-blue-50 p-5 rounded-2xl">
              <h3 className="font-semibold">Business</h3>

              <p className="text-3xl font-bold text-blue-600">
                {summary.businessCount}
              </p>
            </div>

            <div className="bg-purple-50 p-5 rounded-2xl">
              <h3 className="font-semibold">First Class</h3>

              <p className="text-3xl font-bold text-purple-600">
                {summary.firstClassCount}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {sortedSeats.map((seat) => (
            <div
              key={seat.seatId}
              className={`
    rounded-xl
    p-4
    text-white
    text-center
    shadow-md
    transition
    hover:scale-105
    ${getSeatColor(seat.seatStatus)}
  `}
            >
              <div className="font-bold text-lg">{seat.seatNumber}</div>

              <div className="text-xs">{seat.seatClass}</div>

              <div className="text-xs mt-1">{seat.seatStatus}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminSeats;
