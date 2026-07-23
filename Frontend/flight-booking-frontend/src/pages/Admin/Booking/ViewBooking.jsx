import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getBookingById,
} from "../../../api/bookingApi";

function ViewBooking() {
  const { bookingId } = useParams();

  const navigate = useNavigate();

  const [booking, setBooking] =
    useState(null);

  useEffect(() => {
    const loadBooking = async () => {
      try {
        const response =
          await getBookingById(
            bookingId
          );

        setBooking(
          response.data
        );
      } catch (error) {
        console.error(error);
      }
    };

    loadBooking();
  }, [bookingId]);

  if (!booking) {
    return (
      <div className="min-h-screen bg-[#FCFAFF] flex items-center justify-center">

        <div className="text-xl font-semibold text-[#7E57C2]">
          Loading Booking...
        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFAFF]">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold text-[#2D2D44]">
              Booking Details
            </h1>

            <p className="text-[#6B7280] mt-2">
              View booking information and passenger details
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/admin/bookings")
            }
            className="
              px-5
              py-3
              rounded-2xl
              border
              border-[#D4AF37]
              text-[#D4AF37]
              font-semibold
              hover:bg-[#FFF8E6]
              transition
            "
          >
            Back
          </button>

        </div>

        {/* Booking Details */}

        <div className="bg-white border border-[#E9E5F5] rounded-3xl p-8 shadow-sm mb-8">

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

            <div>
              <p className="text-[#6B7280]">
                Booking ID
              </p>

              <h3 className="font-semibold text-lg">
                {booking.bookingId}
              </h3>
            </div>

            <div>
              <p className="text-[#6B7280]">
                Booking Reference
              </p>

              <h3 className="font-semibold text-lg text-[#7E57C2]">
                {booking.bookingReference}
              </h3>
            </div>

            <div>
              <p className="text-[#6B7280]">
                User ID
              </p>

              <h3 className="font-semibold text-lg">
                {booking.userId}
              </h3>
            </div>

            <div>
             <p className="text-[#6B7280]">
  Flight Number
</p>

<h3 className="font-semibold text-lg text-[#7E57C2]">
  {booking.flightNumber}
</h3>
            </div>
            <div>
  <p className="text-[#6B7280]">
    Route
  </p>

  <h3 className="font-semibold text-lg">
    {booking.sourceCity}
    {" → "}
    {booking.destinationCity}
  </h3>
</div>

            <div>
              <p className="text-[#6B7280]">
                Passengers
              </p>

              <h3 className="font-semibold text-lg">
                {
                  booking.numberOfPassengers
                }
              </h3>
            </div>

            <div>

              <p className="text-[#6B7280]">
                Status
              </p>

              {booking.status ===
              "CONFIRMED" ? (
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700">
                  CONFIRMED
                </span>
              ) : booking.status ===
                "CANCELLED" ? (
                <span className="px-3 py-1 rounded-full bg-red-100 text-red-700">
                  CANCELLED
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
                  {booking.status}
                </span>
              )}

            </div>

            <div>
              <p className="text-[#6B7280]">
                Booking Date
              </p>

              <h3 className="font-semibold">
                {booking.bookingDate?.replace(
                  "T",
                  " "
                )}
              </h3>
            </div>

          </div>

        </div>

        {/* Fare Summary */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Base Fare
            </p>

            <h2 className="text-3xl font-bold text-[#7E57C2] mt-2">
              ₹{booking.baseFare}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              GST
            </p>

            <h2 className="text-3xl font-bold text-[#D4AF37] mt-2">
              ₹{booking.gstAmount}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Total Amount
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              ₹{booking.totalAmount}
            </h2>

          </div>

        </div>

        {/* Passenger Table */}

        <div className="bg-white border border-[#E9E5F5] rounded-3xl overflow-hidden shadow-sm">

          <div className="p-6 border-b border-[#E9E5F5]">

            <h2 className="text-2xl font-bold text-[#2D2D44]">
              Passenger Details
            </h2>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="bg-[#F3EEFF]">

                  <th className="p-4 text-left">
                    #
                  </th>

                 <th className="p-4 text-left">
  Name
</th>

<th className="p-4 text-left">
  Age
</th>

<th className="p-4 text-left">
  Gender
</th>

<th className="p-4 text-left">
  Seat
</th>

                </tr>

              </thead>

              <tbody>

                {booking.passengers &&
                booking.passengers.length >
                  0 ? (

                  booking.passengers.map(
                    (
                      passenger,
                      index
                    ) => (
                      <tr
                        key={index}
                        className="
                          border-t
                          border-[#E9E5F5]
                          hover:bg-[#F8F4FF]
                        "
                      >

                        <td className="p-4">
                          {index + 1}
                        </td>

                       <td className="p-4">
  {passenger.firstName}
  {" "}
  {passenger.lastName}
</td>

<td className="p-4">
  {passenger.age}
</td>

<td className="p-4">
  {passenger.gender}
</td>

<td className="p-4 font-semibold text-[#7E57C2]">
  {passenger.seatNumber}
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
                      No Passenger Data Available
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

export default ViewBooking;