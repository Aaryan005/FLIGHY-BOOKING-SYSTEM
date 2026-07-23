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

  const [stats, setStats] = useState({
    airports: 0,
    flights: 0,
    bookings: 0,
    revenue: 0,
  });

  const [recentFlights, setRecentFlights] = useState([]);

  const bookingData = [
    { month: "Jan", bookings: 20 },
    { month: "Feb", bookings: 45 },
    { month: "Mar", bookings: 60 },
    { month: "Apr", bookings: 40 },
    { month: "May", bookings: 85 },
    { month: "Jun", bookings: 110 },
  ];

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const airportsResponse =
          await getAllAirports();

        const flightsResponse =
          await getAllFlights();

        let bookings = [];

        try {
          const bookingsResponse =
            await getAllBookings();

          bookings =
            bookingsResponse.data || [];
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
          airports:
            airportsResponse.data?.length || 0,

          flights:
            flightsResponse.data?.length || 0,

          bookings:
            bookings.length,

          revenue,
        });

        setRecentFlights(
          flightsResponse.data?.slice(
            0,
            5
          ) || []
        );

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

          <h1 className="text-4xl font-bold text-[#2D2D44]">
            Dashboard
          </h1>

          <p className="text-[#6B7280] mt-2">
            Welcome back to SkyWay Administration
          </p>

        </div>

        {/* KPI CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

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
                  ₹{stats.revenue}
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
                      className="
                        border-b
                        border-[#E9E5F5]
                        hover:bg-[#F8F4FF]
                        transition
                      "
                    >

                      <td className="p-3 font-medium text-[#7E57C2]">
                        {flight.flightNumber}
                      </td>

                      <td className="p-3">
                        {flight.airline}
                      </td>

                      <td className="p-3">

                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                          {flight.status}
                        </span>

                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="3"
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