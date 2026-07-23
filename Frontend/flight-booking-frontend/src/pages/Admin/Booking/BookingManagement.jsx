import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAllBookings,
  cancelBooking,
} from "../../../api/bookingApi";

function BookingManagement() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response =
          await getAllBookings();

        setBookings(
          response.data || []
        );
      } catch (error) {
        console.error(
          "Booking Load Error:",
          error
        );
      }
    };

    loadBookings();
  }, []);

  const handleCancel = async (
    bookingId
  ) => {
    const confirmCancel =
      window.confirm(
        "Cancel this booking?"
      );

    if (!confirmCancel) return;

    try {
      await cancelBooking(
        bookingId
      );

      setBookings((prev) =>
        prev.map((booking) =>
          booking.bookingId ===
          bookingId
            ? {
                ...booking,
                status:
                  "CANCELLED",
              }
            : booking
        )
      );

      setMessage(
        "Booking Cancelled Successfully ✅"
      );
    } catch (error) {
      console.error(error);

      setMessage(
        "Failed To Cancel Booking ❌"
      );
    }
  };

  const filteredBookings =
    useMemo(() => {
      return bookings.filter(
        (booking) =>
          booking.bookingReference
            ?.toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            ) ||
          String(
            booking.bookingId
          ).includes(searchTerm) ||
          String(
            booking.userId
          ).includes(searchTerm)
      );
    }, [bookings, searchTerm]);

  const totalRevenue =
  bookings
    .filter(
      booking =>
        booking.status ===
        "CONFIRMED"
    )
    .reduce(
      (sum, booking) =>
        sum +
        Number(
          booking.totalAmount || 0
        ),
      0
    );

  const confirmedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "CONFIRMED"
    ).length;

  return (
    <div className="min-h-screen bg-[#FCFAFF]">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-[#2D2D44]">
            Booking Management
          </h1>

          <p className="text-[#6B7280] mt-2">
            Manage passenger bookings and reservations
          </p>

        </div>

        {/* Message */}

        {message && (
          <div
            className={`
              mb-6
              p-4
              rounded-2xl
              ${
                message.includes(
                  "Successfully"
                )
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }
            `}
          >
            {message}
          </div>
        )}

        {/* Stats */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Total Bookings
            </p>

            <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
              {bookings.length}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Confirmed
            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-2">
              {confirmedBookings}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Revenue
            </p>

            <h2 className="text-3xl font-bold text-[#D4AF37] mt-2">
              ₹{totalRevenue}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Search Results
            </p>

            <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
              {
                filteredBookings.length
              }
            </h2>

          </div>

        </div>

        {/* Search */}

        <div className="mb-6">

          <input
            type="text"
            placeholder="Search booking reference, booking ID, user ID..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            className="
              w-full
              md:w-96
              p-4
              rounded-2xl
              border
              border-[#E9E5F5]
              bg-white
              focus:outline-none
              focus:ring-2
              focus:ring-[#B39DDB]
            "
          />

        </div>

        {/* Table */}

        <div className="bg-white border border-[#E9E5F5] rounded-3xl overflow-hidden shadow-sm">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="bg-[#F3EEFF]">

                  <th className="p-4 text-left">
                    Booking ID
                  </th>

                  <th className="p-4 text-left">
                    Reference
                  </th>

                  <th className="p-4 text-left">
                    User
                  </th>

                  <th className="p-4 text-left">
                    Flight
                  </th>

                  <th className="p-4 text-left">
                    Passengers
                  </th>

                  <th className="p-4 text-left">
                    Amount
                  </th>

                  <th className="p-4 text-left">
                    Date
                  </th>

                  <th className="p-4 text-left">
                    Status
                  </th>

                  <th className="p-4 text-center">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredBookings.length >
                0 ? (

                  filteredBookings.map(
                    (booking) => (

                      <tr
                        key={
                          booking.bookingId
                        }
                        className="
                          border-t
                          border-[#E9E5F5]
                          hover:bg-[#F8F4FF]
                          transition
                        "
                      >

                        <td className="p-4">
                          {
                            booking.bookingId
                          }
                        </td>

                        <td className="p-4 font-semibold text-[#7E57C2]">
                          {
                            booking.bookingReference
                          }
                        </td>

                        <td className="p-4">
                          {
                            booking.userId
                          }
                        </td>

                        <td className="p-4 font-medium">
  {booking.flightNumber}
</td>
<th>Route</th>
<td>
  {booking.sourceCity}
  {" → "}
  {booking.destinationCity}
</td>

                        <td className="p-4">
                          {
                            booking.numberOfPassengers
                          }
                        </td>

                        <td className="p-4 font-medium">
                          ₹
                          {
                            booking.totalAmount
                          }
                        </td>

                        <td className="p-4">
                          {booking.bookingDate?.replace(
                            "T",
                            " "
                          )}
                        </td>

                        <td className="p-4">

                          {booking.status ===
                          "CONFIRMED" ? (
                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                              CONFIRMED
                            </span>
                          ) : booking.status ===
                            "CANCELLED" ? (
                            <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">
                              CANCELLED
                            </span>
                          ) : (
                            <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm">
                              {
                                booking.status
                              }
                            </span>
                          )}

                        </td>

                        <td className="p-4">

                          <div className="flex justify-center gap-2">

                            <button
                              onClick={() =>
                                navigate(
                                  `/admin/bookings/${booking.bookingId}`
                                )
                              }
                              className="
                                px-4
                                py-2
                                rounded-xl
                                text-white
                                bg-gradient-to-r
                                from-[#7E57C2]
                                to-[#5E35B1]
                              "
                            >
                              View
                            </button>

                            {booking.status !==
                              "CANCELLED" && (
                              <button
                                onClick={() =>
                                  handleCancel(
                                    booking.bookingId
                                  )
                                }
                                className="
                                  px-4
                                  py-2
                                  rounded-xl
                                  bg-red-500
                                  text-white
                                  hover:bg-red-600
                                "
                              >
                                Cancel
                              </button>
                            )}

                          </div>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="9"
                      className="
                        p-10
                        text-center
                        text-[#6B7280]
                      "
                    >
                      No Bookings Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookingManagement;