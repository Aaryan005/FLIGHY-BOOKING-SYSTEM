import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  FaPlaneDeparture,
  FaBuilding,
  FaTicketAlt,
  FaRupeeSign,
} from "react-icons/fa";

import { getAllAirports } from "../../api/airportApi";
import { getAllFlights } from "../../api/flightApi";
import { getAllBookings } from "../../api/bookingApi";

function AdminDashboard() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] =
  useState([]);


  const [stats, setStats] = useState({
    airports: 0,
    flights: 0,
    bookings: 0,
    revenue: 0,
  });

  const [recentFlights, setRecentFlights] = useState([]);

useEffect(() => {
  const loadDashboard = async () => {
    try {
      const airports = await getAllAirports();

      const flights = await getAllFlights();

      let bookings = [];

      try {
        const bookingsResponse =
          await getAllBookings();

        bookings =
          bookingsResponse?.data || [];
      } catch (error) {
        console.error(
          "Booking API Error:",
          error
        );
      }

      const revenue = bookings.reduce(
        (sum, booking) =>
          sum +
          Number(
            booking.totalAmount || 0
          ),
        0
      );

      setStats({
        airports: airports?.length || 0,

        flights: flights?.length || 0,

        bookings: bookings?.length || 0,

        revenue,
      });

      const latestFlights =
        [...(flights || [])]
          .sort(
            (a, b) =>
              b.flightId -
              a.flightId
          )
          .slice(0, 5);

      setRecentFlights(latestFlights);

      const monthlyBookings = {};

      bookings.forEach((booking) => {
        const date = new Date(
          booking.bookingDate ||
          booking.createdAt
        );

        if (isNaN(date)) return;

        const month =
          date.toLocaleString(
            "default",
            {
              month: "short",
            }
          );

        monthlyBookings[month] =
          (monthlyBookings[
            month
          ] || 0) + 1;
      });

      const chartData =
        Object.keys(
          monthlyBookings
        ).map((month) => ({
          month,
          bookings:
            monthlyBookings[
              month
            ],
        }));

      setBookingData(chartData);

    } catch (error) {
      console.error(
        "Dashboard Error:",
        error
      );
    }
  };

  loadDashboard();
}, []);


  return (
    <div className="min-h-screen bg-[#FCFAFF]">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">

          <h1
  className="
    text-5xl
    font-bold
    bg-gradient-to-r
    from-[#7E57C2]
    to-[#5E35B1]
    bg-clip-text
    text-transparent
  "
>
            Dashboard
          </h1>

          <p className="text-[#6B7280] mt-2">
            Welcome back to SkyWay Administration
          </p>

        </div>
        <div
  className="
    mb-8
    rounded-[32px]
    p-8
    bg-gradient-to-r
    from-[#7E57C2]
    via-[#6C4BC4]
    to-[#5E35B1]
    text-white
    shadow-xl
  "
>
  <h2 className="text-3xl font-bold">
    SkyWay Administration Center
  </h2>

  <p className="mt-2 text-white/80">
    Monitor airports, flights,
    bookings and revenue
    across the platform.
  </p>
</div>

        {/* KPI CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-xl
    hover:-translate-y-1
    transition-all
    duration-300
  "
>

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[#6B7280]">
                  Airports
                </p>

                <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
                  {stats.airports}
                </h2>

              </div>

              <FaBuilding
                size={32}
                className="text-[#7E57C2]"
              />

            </div>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[#6B7280]">
                  Flights
                </p>

                <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
                  {stats.flights}
                </h2>

              </div>

              <FaPlaneDeparture
                size={32}
                className="text-[#7E57C2]"
              />

            </div>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[#6B7280]">
                  Bookings
                </p>

                <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
                  {stats.bookings}
                </h2>

              </div>

              <FaTicketAlt
                size={32}
                className="text-[#7E57C2]"
              />

            </div>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[#6B7280]">
                  Revenue
                </p>

               <h2 className="text-3xl font-bold text-[#D4AF37] mt-2">
  ₹{stats.revenue.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}
</h2>

              </div>

              <FaRupeeSign
                size={32}
                className="text-[#D4AF37]"
              />

            </div>

          </div>

        </div>

        {/* ANALYTICS */}

        <div className="bg-white border border-[#E9E5F5] rounded-3xl shadow-sm mt-8 p-6">

  <h2 className="text-xl font-bold text-[#2D2D44] mb-6">
    Booking Analytics
  </h2>

  {bookingData.length > 0 ? (
    <ResponsiveContainer
      width="100%"
      height={300}
    >
      <AreaChart data={bookingData}>
        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Area
          type="monotone"
          dataKey="bookings"
          stroke="#7E57C2"
          fill="#B39DDB"
        />
      </AreaChart>
    </ResponsiveContainer>
  ) : (
    <div
      className="
        h-[300px]
        flex
        items-center
        justify-center
        text-gray-500
      "
    >
      No Booking Data Available
    </div>
  )}

</div>
        {/* QUICK ACTIONS */}

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div
            onClick={() =>
              navigate("/admin/airports")
            }
            className="
              bg-white
              border
              border-[#E9E5F5]
              p-6
              rounded-3xl
              shadow-sm
              cursor-pointer
              hover:bg-[#F8F4FF]
              hover:shadow-md
              transition
            "
          >
            <h3 className="text-xl font-bold text-[#2D2D44]">
              Airport Management
            </h3>

            <p className="text-[#6B7280] mt-2">
              Manage airport records
            </p>
          </div>

          <div
            onClick={() =>
              navigate("/admin/flights")
            }
            className="
              bg-white
              border
              border-[#E9E5F5]
              p-6
              rounded-3xl
              shadow-sm
              cursor-pointer
              hover:bg-[#F8F4FF]
              hover:shadow-md
              transition
            "
          >
            <h3 className="text-xl font-bold text-[#2D2D44]">
              Flight Management
            </h3>

            <p className="text-[#6B7280] mt-2">
              Manage flight schedules
            </p>
          </div>

          <div
            onClick={() =>
              navigate("/admin/bookings")
            }
            className="
              bg-white
              border
              border-[#E9E5F5]
              p-6
              rounded-3xl
              shadow-sm
              cursor-pointer
              hover:bg-[#F8F4FF]
              hover:shadow-md
              transition
            "
          >
            <h3 className="text-xl font-bold text-[#2D2D44]">
              Booking Management
            </h3>

            <p className="text-[#6B7280] mt-2">
              Manage reservations
            </p>
          </div>

        </div>

        {/* RECENT FLIGHTS */}

        <div className="bg-white border border-[#E9E5F5] rounded-3xl shadow-sm mt-8 p-6">

          <h2 className="text-xl font-bold text-[#2D2D44] mb-4">
            Recent Flights
          </h2>

          <table className="w-full">

            <thead>

              <tr className="bg-[#F3EEFF]">
  <th className="p-3 text-left">
    Flight Number
  </th>

  <th className="p-3 text-left">
    Airline
  </th>

  <th className="p-3 text-left">
    Date
  </th>

  <th className="p-3 text-left">
    Time
  </th>

  <th className="p-3 text-left">
    Status
  </th>
</tr>


            </thead>

            <tbody>

              {recentFlights.length > 0 ? (

                recentFlights.map(
                  (flight) => (

                    <tr
  key={flight.flightId}
>
  
  <td className="p-3 font-medium text-[#7E57C2]">
    {flight.flightNumber}
  </td>

  <td className="p-3">
  {flight.airline}
</td>

<td className="p-3">
  {new Date(
    flight.flightDate
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })}
</td>

<td className="p-3">
  {new Date(
    flight.departureTime
  ).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}
</td>

<td className="p-3">
  <span
    className={`
      px-3
      py-1
      rounded-full
      text-xs
      font-semibold
      ${
        flight.status === "SCHEDULED"
          ? "bg-green-100 text-green-700"
          : flight.status === "CANCELLED"
          ? "bg-red-100 text-red-700"
          : "bg-yellow-100 text-yellow-700"
      }
    `}
  >
    {flight.status}
  </span>
</td>
                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="
                      text-center
                      p-8
                      text-[#6B7280]
                    "
                  >
                    No Flights Available
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;