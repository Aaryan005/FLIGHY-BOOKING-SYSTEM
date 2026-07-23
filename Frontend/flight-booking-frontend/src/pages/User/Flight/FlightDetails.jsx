import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import Navbar from "../../../components/Navbar";

import {
  FaPlane,
  FaClock,
  FaUsers,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { getFlightById } from "../../../api/flightApi";

function FlightDetails() {
  const { flightId } = useParams();

  const navigate = useNavigate();

  const [flight, setFlight] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadFlight = async () => {
      try {
        const response =
          await getFlightById(flightId);

        setFlight(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadFlight();
  }, [flightId]);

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
      Loading Flight Details...
    </p>

  </div>
</div>
      </>
    );
  }

  if (!flight) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen flex items-center justify-center">
          <h2 className="text-2xl font-bold text-red-500">
            Flight Not Found
          </h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF]">

        {/* HEADER */}

        {/* HEADER */}

<div
  className="
    relative
    overflow-hidden
    bg-gradient-to-r
    from-[#7E57C2]
    via-[#6C4BC4]
    to-[#5E35B1]
    text-white
    py-20
  "
>

  <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

  <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#D4AF37]/20 rounded-full blur-3xl" />

  <div className="max-w-7xl mx-auto px-6 relative z-10">

    <span
      className="
        inline-block
        px-4
        py-2
        bg-white/15
        rounded-full
        backdrop-blur-md
      "
    >
      ✈️ Flight Information
    </span>

    <h1
      className="
        text-5xl
        md:text-6xl
        font-bold
        mt-6
      "
    >
      Flight Details
    </h1>

    <p
      className="
        mt-5
        text-xl
        text-white/90
      "
    >
      {flight.sourceCity}
      {" → "}
      {flight.destinationCity}
    </p>

  </div>

</div>

        <div className="max-w-6xl mx-auto p-6">

          <div
            className="
              bg-white
              rounded-[32px]
              border
              border-[#E9E5F5]
              shadow-xl
              p-8
            "
          >

            {/* TOP */}

            <div
  className="
    flex
    flex-col
    md:flex-row
    justify-between
    gap-8
  "
>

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
      SKYWAY AIRLINES
    </span>

    <h2
      className="
        text-4xl
        font-bold
        text-[#2D2D44]
        mt-4
      "
    >
      {flight.airline}
    </h2>

    <p className="text-gray-500 mt-2">
      Flight Number :
      {" "}
      {flight.flightNumber}
    </p>

  </div>

  <div className="text-right">

    <p className="text-gray-500">
      Starting Price
    </p>

    <h2
      className="
        text-5xl
        font-bold
        text-[#7E57C2]
      "
    >
      ₹{flight.price}
    </h2>

  </div>

</div>

            {/* ROUTE */}

           <div
  className="
    my-10
    bg-gradient-to-r
    from-[#F8F4FF]
    to-[#FCFAFF]
    p-10
    rounded-[32px]
    border
    border-[#E9E5F5]
  "
>

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-2xl font-bold">
                    {flight.sourceCity}
                  </h3>

                  <p className="text-gray-500">
                    {flight.sourceAirportCode}
                  </p>

                  <p className="mt-2">
                    {new Date(
                      flight.departureTime
                    ).toLocaleString()}
                  </p>

                </div>

                <div className="text-center">

  <div
    className="
      flex
      items-center
      gap-3
    "
  >

    <div
      className="
        w-16
        h-[2px]
        bg-[#7E57C2]
      "
    />

    <FaPlane
      className="
        text-[#7E57C2]
        text-2xl
      "
    />

    <div
      className="
        w-16
        h-[2px]
        bg-[#7E57C2]
      "
    />

  </div>

  <p className="mt-4 text-gray-500">
    {flight.duration}
  </p>

</div>

                <div className="text-right">

                  <h3 className="text-2xl font-bold">
                    {flight.destinationCity}
                  </h3>

                  <p className="text-gray-500">
                    {
                      flight.destinationAirportCode
                    }
                  </p>

                  <p className="mt-2">
                    {new Date(
                      flight.arrivalTime
                    ).toLocaleString()}
                  </p>

                </div>

              </div>

            </div>

            {/* INFO CARDS */}

            <div className="grid md:grid-cols-4 gap-6">

              <div
                className="
                  bg-white
border
border-[#E9E5F5]
p-6
rounded-3xl
shadow-sm
hover:shadow-lg
transition-all
duration-300
                "
              >
                <FaClock
                  className="
                    text-[#7E57C2]
                    text-2xl
                  "
                />

                <p className="mt-3 text-gray-500">
                  Duration
                </p>

                <h3 className="font-bold">
                  {flight.duration}
                </h3>

              </div>

              <div
                className="
                 bg-white
border
border-[#E9E5F5]
p-6
rounded-3xl
shadow-sm
hover:shadow-lg
transition-all
duration-300
                "
              >
                <FaUsers
                  className="
                    text-[#7E57C2]
                    text-2xl
                  "
                />

                <p className="mt-3 text-gray-500">
                  Seats Available
                </p>

                <h3 className="font-bold">
                  {flight.availableSeats}
                </h3>

              </div>

              <div
                className="
                 bg-white
border
border-[#E9E5F5]
p-6
rounded-3xl
shadow-sm
hover:shadow-lg
transition-all
duration-300
                "
              >
                <FaPlane
                  className="
                    text-[#7E57C2]
                    text-2xl
                  "
                />

                <p className="mt-3 text-gray-500">
                  Total Seats
                </p>

                <h3 className="font-bold">
                  {flight.totalSeats}
                </h3>

              </div>

              <div
                className="
                 bg-white
border
border-[#E9E5F5]
p-6
rounded-3xl
shadow-sm
hover:shadow-lg
transition-all
duration-300
                "
              >
                <FaMapMarkerAlt
                  className="
                    text-[#7E57C2]
                    text-2xl
                  "
                />

                <p className="mt-3 text-gray-500">
                  Flight Status
                </p>

                <span
  className={`
    px-3
    py-1
    rounded-full
    text-sm
    font-semibold
    ${
      flight.status === "SCHEDULED"
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-700"
    }
  `}
>
  {flight.status}
</span>

              </div>

            </div>

            {/* BUTTONS */}

<div
  className="
    flex
    flex-col
    md:flex-row
    gap-4
    mt-12
  "
>

  <button
    onClick={() => navigate(-1)}
    className="
      px-8
      py-4
      rounded-2xl
      border
      border-[#D4AF37]
      text-[#D4AF37]
      font-semibold
      hover:bg-[#FFF8E1]
      transition
    "
  >
    ← Back
  </button>

  <button
    onClick={() =>
      navigate(
        `/additional-services/${flight.flightId}`,
        {
          state: {
            flight,
          },
        }
      )
    }
    className="
      flex-1
      py-4
      rounded-2xl
      bg-gradient-to-r
      from-[#7E57C2]
      to-[#5E35B1]
      text-white
      font-bold
      hover:shadow-xl
      hover:scale-[1.01]
      transition-all
    "
  >
    Continue Booking →
  </button>

</div>

          </div>

        </div>

      </div>
    </>
  );
}

export default FlightDetails;