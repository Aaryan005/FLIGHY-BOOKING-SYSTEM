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
const canCancelBooking = (booking) => {
  if (booking.status === "CANCELLED") {
    return false;
  }

  const flightDate = new Date(
    booking.flightDate + "T00:00:00"
  );

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  return flightDate >= today;
};


  return (
    <div className="min-h-screen bg-[#FCFAFF]">

      <div className="w-full">

        {/* Header */}

        <div className="mb-8">
  <div className="flex items-center justify-between">

    <div>
      <h1 className="text-4xl font-bold text-[#2D2D44]">
        Booking Management
      </h1>

      <p className="text-[#6B7280] mt-2">
        Monitor reservations, cancellations and revenue analytics
      </p>
    </div>

    <div className="hidden md:flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#F3EEFF]">
      <span className="h-3 w-3 rounded-full bg-green-500"></span>

      <span className="font-medium text-[#5E35B1]">
        Live Data
      </span>
    </div>

  </div>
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

          <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-lg
    transition-all
    duration-300
  "
>

            <p className="text-[#6B7280]">
              Total Bookings
            </p>

            <h2 className="text-4xl font-bold mt-2">
           {bookings.length.toLocaleString()}
            </h2>

          </div>

          <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-lg
    transition-all
    duration-300
  "
>

            <p className="text-[#6B7280]">
              Confirmed
            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-2">
              {confirmedBookings}
            </h2>

          </div>

          <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-lg
    transition-all
    duration-300
  "
>

            <p className="text-[#6B7280]">
              Revenue
            </p>

            <h2 className="text-3xl font-bold text-[#D4AF37] mt-2">
             ₹{totalRevenue.toLocaleString()}
            </h2>

          </div>

          <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-lg
    transition-all
    duration-300
  "
>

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

          <div className="mb-8">
  <div className="relative max-w-lg">

    <input
      type="text"
      placeholder="Search bookings..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
      className="
        w-full
        pl-5
        pr-5
        py-4
        rounded-2xl
        border
        border-[#E9E5F5]
        bg-white
        shadow-sm
        focus:ring-2
        focus:ring-[#B39DDB]
        focus:outline-none
      "
    />

  </div>
</div>

        </div>

        {/* Table */}

        <div
  className="
    bg-white
    border
    border-[#E9E5F5]
    rounded-3xl
    p-6
    shadow-sm
    hover:shadow-lg
    transition-all
    duration-300
  "
>

          <div className="overflow-x-auto">

            <table className="w-full table-fixed">

              <thead>

                <tr
  className="
    bg-gradient-to-r
    from-[#F7F3FF]
    to-[#FFF8E7]
  "
>

                  <th className="w-[90px] p-4 text-left">
                    Booking ID
                  </th>

                  <th className="w-[180px] p-4 text-left">
                    Reference
                  </th>

                  <th className=" w-[100px] p-4 text-left">
                    User
                  </th>

                  <th className=" w-[140px] p-4 text-left">
                    Flight
                  </th>

                  <th className="w-[180px] p-4 text-left">Route</th>

                  <th className="w-[100px] p-4 text-left">
                    Passengers
                  </th>

                  <th className="w-[140px] p-4 text-left">
                    Amount
                  </th>

                  <th className="w-[180px] p-4 text-left">
                    Date
                  </th>

                  <th className="w-[160px] p-4 text-left">
                    Status
                  </th>

                  <th className="w-50 p-4 text-center">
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
  border-b
  border-[#F0ECF8]
  hover:bg-[#FAF8FF]
  transition-all
  duration-200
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
<td className="p-4">
  <div className="font-medium">
    {booking.sourceCity}
    <span className="mx-2 text-gray-400">
      →
    </span>
    {booking.destinationCity}
  </div>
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
                          {new Date(
  booking.bookingDate
).toLocaleString("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})}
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

                            {canCancelBooking(booking) ? (
  <button
    onClick={() =>
      handleCancel(booking.bookingId)
    }
    className="
      px-4
      py-2
      rounded-xl
      bg-red-500
      text-white
    "
  >
    Cancel
  </button>
) : (
  <span
    className="
      px-4
      py-2
      rounded-xl
      bg-gray-100
      text-gray-500
      text-sm
    "
  >
    Expired
  </span>
)}
                          </div>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>
<td
  colSpan="10"
  className="py-20 text-center"
>
  <div className="text-6xl mb-4">
    ✈
  </div>

  <h3 className="text-xl font-semibold text-gray-700">
    No Bookings Found
  </h3>

  <p className="text-gray-500 mt-2">
    Try changing your search criteria
  </p>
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