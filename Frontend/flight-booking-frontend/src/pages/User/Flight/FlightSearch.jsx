import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../../components/Navbar";
import { getAllAirports } from "../../../api/airportApi";
import {toast} from "sonner";
import {
  FaPlaneDeparture,
  FaPlaneArrival,
  FaUsers,
  FaCalendarAlt,
  FaSearch,
} from "react-icons/fa";

function FlightSearch() {
  const navigate = useNavigate();

  const [airports, setAirports] = useState([]);

  const [searchData, setSearchData] = useState({
    sourceAirportId: "",
    destinationAirportId: "",
    departureDate: "",
    passengers: 1,
  });

  useEffect(() => {
    const fetchAirports = async () => {
      try {
        const data = await getAllAirports();
        setAirports(data || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAirports();
  }, []);

const handleChange = (e) => {
  setSearchData({
    ...searchData,
    [e.target.name]: e.target.value,
  });
};

const handleSearch = (e) => {
  e.preventDefault();

  if (
    !searchData.sourceAirportId ||
    !searchData.destinationAirportId
  ) {
   toast.warning(
  "Please select both source and destination airports."
);
    return;
  }

  if (
    String(searchData.sourceAirportId) ===
    String(searchData.destinationAirportId)
  ) {
    toast.error(
      "Source and Destination cannot be the same."
    );
    return;
  }

  const sourceAirport = airports.find(
    (airport) =>
      String(airport.airportId) ===
      String(searchData.sourceAirportId)
  );

  const destinationAirport = airports.find(
    (airport) =>
      String(airport.airportId) ===
      String(searchData.destinationAirportId)
  );

navigate("/flight-results", {
  state: {
    sourceAirportId:
      searchData.sourceAirportId,

    destinationAirportId:
      searchData.destinationAirportId,

    departureDate:
      searchData.departureDate,

    source:
      sourceAirport?.city,

    destination:
      destinationAirport?.city,

    passengers:
      searchData.passengers,
  },
});
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF]">

        {/* HERO */}

<div
  className="
    relative
    overflow-hidden
    bg-gradient-to-r
    from-[#7E57C2]
    via-[#6C4BC4]
    to-[#5E35B1]
    text-white
    py-28
  "
>

  <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

  <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-3xl" />

  <div className="max-w-7xl mx-auto px-6 relative z-10">

    <div className="max-w-3xl">

      <span
        className="
          inline-block
          px-4
          py-2
          rounded-full
          bg-white/15
          backdrop-blur-md
          text-sm
        "
      >
        ✈️ Search • Compare • Travel
      </span>

      <h1
        className="
          text-5xl
          md:text-6xl
          font-bold
          mt-6
          leading-tight
        "
      >
        Find Your Perfect Flight
      </h1>

      <p
        className="
          mt-6
          text-xl
          text-white/90
          max-w-2xl
        "
      >
        Search flights across hundreds
        of destinations and enjoy a
        seamless booking experience.
      </p>

      <div className="flex flex-wrap gap-3 mt-8">

        <span className="bg-white/15 px-4 py-2 rounded-full">
          🌎 50+ Countries
        </span>

        <span className="bg-white/15 px-4 py-2 rounded-full">
          ✈️ 5000+ Flights
        </span>

        <span className="bg-white/15 px-4 py-2 rounded-full">
          ⭐ Premium Experience
        </span>

      </div>

    </div>

  </div>

</div>
        {/* SEARCH CARD */}

        <div className="max-w-6xl mx-auto px-6 -mt-16">
         <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-[36px]
    shadow-2xl
    p-10
    backdrop-blur-md
  "
>

  <div className="mb-8">

    <h2
      className="
        text-3xl
        font-bold
        text-[#2D2D44]
      "
    >
      Search Available Flights
    </h2>

    <p className="text-gray-500 mt-2">
      Select your route, departure date
      and number of passengers.
    </p>

  </div>
            <form
              onSubmit={handleSearch}
              className="space-y-8"
            >
              <div className="grid lg:grid-cols-2 gap-6">

                {/* SOURCE */}

                <div>

  <label
    className="
      block
      mb-3
      font-semibold
      text-[#2D2D44]
    "
  >
    Flying From
  </label>

  <div className="relative">

    <FaPlaneDeparture
      className="
        absolute
        left-4
        top-1/2
        -translate-y-1/2
        text-[#7E57C2]
      "
    />

    <select
      name="sourceAirportId"
      value={searchData.sourceAirportId}
      onChange={handleChange}
      required
      className="
        w-full
        pl-12
        py-4
        pr-4
        rounded-2xl
        border
        border-[#E9E5F5]
        bg-[#FCFAFF]
        focus:ring-2
        focus:ring-[#7E57C2]
        focus:outline-none
      "
    >
      <option value="">
        Select Departure City
      </option>

      {airports.map((airport) => (
        <option
          key={airport.airportId}
          value={airport.airportId}
        >
          {airport.city}
        </option>
      ))}
    </select>

  </div>

</div>
                {/* DESTINATION */}

                <div>
                  <label className="block mb-3 font-semibold text-[#2D2D44]">
                    Flying To
                  </label>

                  <div className="relative">
                    <FaPlaneArrival
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-[#7E57C2]
                      "
                    />

                    <select
                      name="destinationAirportId"
                      value={
                        searchData.destinationAirportId
                      }
                      onChange={handleChange}
                      required
                      className="
                        w-full
                        pl-12
                        p-4
                        rounded-2xl
                        border
                        border-[#E9E5F5]
                        focus:ring-2
                        focus:ring-[#B39DDB]
                        focus:outline-none
                      "
                    >
                      <option value="">
                        Select Destination City
                      </option>

                      {airports
                        .filter(
                          (airport) =>
                            String(
                              airport.airportId
                            ) !==
                            String(
                              searchData.sourceAirportId
                            )
                        )
                        .map(
                          (airport) => (
                            <option
                              key={
                                airport.airportId
                              }
                              value={
                                airport.airportId
                              }
                            >
                              {airport.city}
                            </option>
                          )
                        )}
                    </select>
                  </div>
                </div>
              </div>

              {/* DATE + PASSENGERS */}

              <div className="grid lg:grid-cols-2 gap-6">

                <div>
                  <label className="block mb-3 font-semibold text-[#2D2D44]">
                    Departure Date
                  </label>

                  <div className="relative">
                    <FaCalendarAlt
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-[#7E57C2]
                      "
                    />

                    <input
                      type="date"
                      min={
                        new Date()
                          .toISOString()
                          .split("T")[0]
                      }
                      name="departureDate"
                      value={
                        searchData.departureDate
                      }
                      onChange={handleChange}
                      required
                      className="
                        w-full
                        pl-12
                        p-4
                        rounded-2xl
                        border
                        border-[#E9E5F5]
                        focus:ring-2
                        focus:ring-[#B39DDB]
                        focus:outline-none
                      "
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-[#2D2D44]">
                    Passengers
                  </label>

                  <div className="relative">
                    <FaUsers
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-[#7E57C2]
                      "
                    />

                    <input
                      type="number"
                      min="1"
                      max="9"
                      name="passengers"
                      value={
                        searchData.passengers
                      }
                      onChange={handleChange}
                      className="
                        w-full
                        pl-12
                        p-4
                        rounded-2xl
                        border
                        border-[#E9E5F5]
                        focus:ring-2
                        focus:ring-[#B39DDB]
                        focus:outline-none
                      "
                    />
                  </div>
                </div>

              </div>

              <button
  type="submit"
  className="
    w-full
    py-5
    rounded-2xl
    bg-gradient-to-r
    from-[#7E57C2]
    to-[#5E35B1]
    text-white
    font-bold
    text-lg
    hover:shadow-xl
    hover:-translate-y-1
    transition-all
    duration-300
    flex
    items-center
    justify-center
    gap-3
  "
>
  <FaSearch />
  Search Available Flights
</button>

            </form>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-16">

  <div className="grid md:grid-cols-3 gap-6">

    <div
      className="
        bg-white
        rounded-3xl
        border
        border-[#E9E5F5]
        p-6
        shadow-sm
      "
    >
      <h3 className="font-bold text-xl">
        ✈️ Easy Booking
      </h3>

      <p className="mt-3 text-gray-500">
        Find and book flights
        in just a few clicks.
      </p>
    </div>

    <div
      className="
        bg-white
        rounded-3xl
        border
        border-[#E9E5F5]
        p-6
        shadow-sm
      "
    >
      <h3 className="font-bold text-xl">
        💰 Best Prices
      </h3>

      <p className="mt-3 text-gray-500">
        Competitive fares across
        all major routes.
      </p>
    </div>

    <div
      className="
        bg-white
        rounded-3xl
        border
        border-[#E9E5F5]
        p-6
        shadow-sm
      "
    >
      <h3 className="font-bold text-xl">
        🛡 Secure Booking
      </h3>

      <p className="mt-3 text-gray-500">
        Safe and reliable booking
        experience.
      </p>
    </div>

  </div>

</div>
    </>
  );
}

export default FlightSearch;