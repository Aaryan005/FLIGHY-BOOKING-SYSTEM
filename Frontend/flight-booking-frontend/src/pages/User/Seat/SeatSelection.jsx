import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import Navbar from "../../../components/Navbar";

import { getSeatsByFlight } from "../../../api/seatApi";
import { getFlightById } from "../../../api/flightApi";

import { FaCheckCircle } from "react-icons/fa";
import { toast } from "sonner";

function SeatSelection() {
  const { flightId } = useParams();
  const navigate = useNavigate();

  const location = useLocation();

  const passengers = Number(location.state?.passengers || 1);

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const [loading, setLoading] = useState(true);

  const [flight, setFlight] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const seatData = await getSeatsByFlight(flightId);

        const flightData = await getFlightById(flightId);
        

        setSeats(seatData || []);

        setFlight(flightData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [flightId]);

  const handleSeatSelect = (seat) => {
    console.log("Clicked Seat:", seat);

    if (seat.seatStatus !== "AVAILABLE") {
      return;
    }

    const exists = selectedSeats.some((s) => s.seatId === seat.seatId);

    if (exists) {
      setSelectedSeats((prev) => prev.filter((s) => s.seatId !== seat.seatId));
    } else {
      if (selectedSeats.length >= passengers) {
        toast.warning(`You can only select ${passengers} seat(s)`);

        return;
      }

      setSelectedSeats((prev) => [...prev, seat]);
    }
  };

  const getSeatClass = (seat) => {
    const isSelected = selectedSeats.some((s) => s.seatId === seat.seatId);

    if (isSelected) {
      return `
      bg-purple-600
      text-white
      shadow-lg
      scale-105
      border-2
      border-purple-800
    `;
    }

    if (seat.seatStatus === "BOOKED") {
      return `
      bg-red-100
      text-red-600
      cursor-not-allowed
    `;
    }

    if (seat.seatStatus === "RESERVED") {
      return `
      bg-yellow-100
      text-yellow-700
      cursor-not-allowed
    `;
    }

    return `
    bg-green-100
    text-green-700
    hover:bg-green-500
    hover:text-white
    cursor-pointer
  `;
  };
  const seatRows = [
    ...new Set(seats.map((seat) => seat.seatNumber.match(/\d+/)?.[0])),
  ].sort((a, b) => Number(a) - Number(b));

  if (loading) {
    return (
      <>
        <Navbar />

        <div
          className="
    min-h-screen
    flex
    justify-center
    items-center
    bg-[#FCFAFF]
  "
        >
          <div className="text-center">
            <div
              className="
        w-16
        h-16
        border-4
        border-[#C5B3F7]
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
              Loading Seat Map...
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F8F7FC]">
        {/* HERO */}

        {/* HERO */}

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
            <span
              className="
        px-4
        py-2
        rounded-full
        bg-white/15
        text-sm
      "
            >
              ✈️ Seat Selection
            </span>

            <h1
              className="
        text-5xl
        md:text-6xl
        font-bold
        mt-6
      "
            >
              Choose Your Seat
            </h1>

            <p
              className="
        mt-4
        text-xl
        text-white/90
      "
            >
              Select exactly {passengers} seat(s) for your journey.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* SEAT MAP */}

            <div className="lg:col-span-3">
              <div
                className="
                  bg-white
                  rounded-3xl
                  shadow-lg
                  p-8
                "
              >
                <div className="text-center mb-8">
                  <div
                    className="
    inline-block
    bg-gradient-to-r
    from-[#F5F3FF]
    to-[#EDE9FE]
    px-10
    py-4
    rounded-full
    text-[#5E35B1]
    font-bold
    shadow-md
  "
                  >
                    ✈ AIRCRAFT FRONT
                  </div>
                </div>

                {/* LEGEND */}

                <div
                  className="
    flex
    flex-wrap
    justify-center
    gap-8
    mb-10
  "
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-green-500" />

                    <span className="font-medium">Available</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-purple-600" />

                    <span className="font-medium">Selected</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-red-500" />

                    <span className="font-medium">Booked</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded bg-yellow-500" />

                    <span className="font-medium">Reserved</span>
                  </div>
                </div>

                <div
                  className="
    mb-8
    bg-[#F8F4FF]
    rounded-2xl
    p-4
  "
                >
                  <div className="flex justify-between">
                    <span className="font-medium text-[#2D2D44]">
                      Selected Seats
                    </span>

                    <span className="font-bold text-[#7E57C2]">
                      {selectedSeats.length} / {passengers}
                    </span>
                  </div>

                  <div
                    className="
      mt-3
      h-2
      rounded-full
      bg-gray-200
      overflow-hidden
    "
                  >
                    <div
                      className="h-full bg-[#7E57C2]"
                      style={{
                        width: `${(selectedSeats.length / passengers) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* SEATS */}

                <div className="space-y-4">
                  {seatRows.map((rowNumber) => {
                    const rowSeats = seats.filter(
                      (seat) => seat.seatNumber.match(/\d+/)?.[0] === rowNumber,
                    );

                    return (
                      <div
                        key={rowNumber}
                        className="
          flex
          items-center
          justify-center
          gap-3
        "
                      >
                        {/* LEFT SIDE */}
                        {rowSeats
                          .filter((seat) =>
                            ["A", "B", "C"].includes(seat.seatNumber.slice(-1)),
                          )
                          .map((seat) => (
                            <button
                              key={seat.seatId}
                              onClick={() => handleSeatSelect(seat)}
                              className={`
                h-14
                w-14
                rounded-2xl
                font-semibold
                transition-all
                ${getSeatClass(seat)}
              `}
                            >
                              {seat.seatNumber}
                            </button>
                          ))}

                        {/* AISLE */}
                        <div
                          className="
            w-12
            text-center
            text-gray-400
            font-bold
          "
                        >
                          ✈
                        </div>

                        {/* RIGHT SIDE */}
                        {rowSeats
                          .filter((seat) =>
                            ["D", "E", "F"].includes(seat.seatNumber.slice(-1)),
                          )
                          .map((seat) => (
                            <button
                              key={seat.seatId}
                              onClick={() => handleSeatSelect(seat)}
                              className={`
                h-14
                w-14
                rounded-2xl
                font-semibold
                transition-all
                ${getSeatClass(seat)}
              `}
                            >
                              {seat.seatNumber}
                            </button>
                          ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SUMMARY */}
            {/* <div className="mb-6">

  <div className="flex justify-between text-sm">

    <span>
      Selected Seats
    </span>

    <span>
      {selectedSeats.length}/{passengers}
    </span>

  </div>

  <div
    className="
      h-3
      rounded-full
      bg-gray-200
      mt-2
      overflow-hidden
    "
  >
    <div
      className="
        h-full
        bg-[#7E57C2]
      "
      style={{
        width: `${
          (selectedSeats.length /
            passengers) *
          100
        }%`,
      }}
    />
  </div>

</div> */}

            <div>
              <div
                className="
                 bg-white
rounded-[32px]
shadow-xl
border
border-[#E9E5F5]
p-6
sticky
top-6
                "
              >
                <h2
                  className="
    text-2xl
    font-bold
    text-[#2D2D44]
    mb-6
  "
                >
                  Flight Summary
                </h2>

                <div
                  className="
    bg-[#F8F4FF]
    rounded-2xl
    p-4
    mb-6
  "
                >
                  <p className="text-sm text-gray-500">Passengers</p>

                  <p
                    className="
      text-xl
      font-bold
      text-[#7E57C2]
    "
                  >
                    {passengers}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-gray-500">Flight</p>

                    <p className="font-semibold">{flight?.flightNumber}</p>
                    <p className="text-sm text-gray-500">
                      {flight?.sourceCity} → {flight?.destinationCity}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Selected Seats</p>

                    {selectedSeats.length > 0 ? (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {selectedSeats.map((seat) => (
                          <span
                            key={seat.seatId}
                            className="
            px-3
            py-2
            rounded-full
            bg-[#F3EEFF]
            text-[#7E57C2]
            font-semibold
          "
                          >
                            {seat.seatNumber}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="font-medium text-gray-400 mt-2">
                        Select your preferred seats
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-500">Total Seats</p>

                    <p className="font-semibold text-2xl text-[#7E57C2]">
                      {selectedSeats.length}
                    </p>
                    <div>
                      <p className="text-gray-500">Passengers</p>

                      <p className="font-semibold">{passengers}</p>
                    </div>

                    {selectedSeats.length < passengers && (
                      <p className="text-red-500 font-medium">
                        Select {passengers - selectedSeats.length} more seat(s)
                      </p>
                    )}
                  </div>
                </div>

                <button
                  disabled={selectedSeats.length !== passengers}
                  onClick={() => {
                    if (selectedSeats.length !== passengers) {
                      toast.warning(
                        `Please select exactly ${passengers} seat(s)`,
                      );

                      return;
                    }

                    navigate("/passenger-details", {
                      state: {
                        flight,
                        selectedSeats,
                        passengers,
                      },
                    });
                  }}
                  className="
    mt-8
    w-full
    py-4
    rounded-2xl
    bg-gradient-to-r
from-[#7E57C2]
to-[#5E35B1]
hover:shadow-xl
hover:scale-[1.01]
transition-all
    text-white
    font-semibold
    disabled:bg-gray-300
    disabled:cursor-not-allowed
  "
                >
                  Continue To Passenger Details →
                </button>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Instant Confirmation
                  </div>

                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Secure Booking
                  </div>

                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Digital Ticket
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SeatSelection;
