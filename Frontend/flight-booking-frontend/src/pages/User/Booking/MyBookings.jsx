import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../../components/Navbar";

import { getBookingsByUser, cancelBooking } from "../../../api/bookingApi";
import { toast } from "sonner";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const userId = user?.userId || localStorage.getItem("userId");

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const data = await getBookingsByUser(userId);

        setBookings(data || []);
        console.log(bookings);
      } catch (error) {
        console.error(error);
      }
    };

    if (userId) {
      loadBookings();
    }
  }, [userId]);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Cancel Booking?")) {
      return;
    }

    try {
      await cancelBooking(bookingId);

      const data = await getBookingsByUser(userId);

      setBookings(data);
    } catch (error) {
      console.error(error);

    toast.error(
  "Unable to cancel booking. Please try again."
);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F8F7FC]">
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

  <div className="max-w-7xl mx-auto px-6 relative z-10">
    <h1 className="text-5xl md:text-6xl font-bold">
      My Bookings
    </h1>

    <p className="mt-4 text-xl text-white/90">
      Manage your trips and view tickets.
    </p>
  </div>
</div>

<div
  className="
    bg-white
    rounded-3xl
    border
    border-[#E9E5F5]
    p-5
    mb-6
  "
>
  <h3 className="font-semibold">
    {bookings.length} Booking(s)
  </h3>

  <p className="text-sm text-gray-500 mt-1">
    View, manage and download tickets.
  </p>
</div>

        <div className="max-w-7xl mx-auto p-6">
          {bookings.length === 0 ? (
           <div
  className="
    bg-white
    rounded-[32px]
    p-16
    text-center
    shadow-lg
    border
    border-[#E9E5F5]
  "
>
  <div className="text-6xl mb-4">
    ✈️
  </div>

  <h2 className="text-3xl font-bold">
    No Bookings Found
  </h2>

  <p className="text-gray-500 mt-3">
    Your upcoming trips will appear here.
  </p>
</div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <div
                  key={booking.bookingId}
                 className="
  bg-white
  rounded-[32px]
  p-8
  shadow-sm
  border
  border-[#E9E5F5]
  hover:shadow-xl
  transition-all
"
                >
                  <div className="flex flex-col lg:flex-row justify-between">
                    <div>
                      <div
  className="
    inline-block
    px-3
    py-1
    rounded-full
    bg-[#F8F4FF]
    text-[#7E57C2]
    text-sm
    font-semibold
    mb-3
  "
>
  SKYWAY AIRLINES
</div>



<h2 className="text-3xl font-bold">
  {booking.flightNumber}
</h2>

                      <p
  className="
    text-lg
    font-semibold
    text-[#2D2D44]
    mt-2
  "
>
  {booking.sourceCity}
  {" ✈ "}
  {booking.destinationCity}
</p>

                      <div className="grid md:grid-cols-2 gap-4 mt-5">

  <div>
    <p className="text-gray-500">
      Journey Date
    </p>
    <p className="font-semibold">
      {booking.flightDate}
    </p>
  </div>

  <div>
    <p className="text-gray-500">
      Passengers
    </p>
    <p className="font-semibold">
      {booking.numberOfPassengers}
    </p>
  </div>

  <div>
    <p className="text-gray-500">
      Fare
    </p>
    <p className="font-semibold text-[#7E57C2]">
      ₹{booking.totalAmount}
    </p>
  </div>

  <div>
    <p className="text-gray-500">
      Booking ID
    </p>
    <p className="font-semibold">
      #{booking.bookingId}
    </p>
  </div>

</div>

                     <div className="mt-3">

  <span
    className={`
      px-3
      py-1
      rounded-full
      text-sm
      font-semibold
      ${
        booking.status === "CANCELLED"
          ? "bg-red-100 text-red-600"
          : "bg-green-100 text-green-600"
      }
    `}
  >
    {booking.status}
  </span>

</div>
                    </div>

                    <div className="flex gap-3 mt-4 lg:mt-0">
                      <button
                        onClick={() => navigate(`/ticket/${booking.bookingId}`)}
                       className="
  px-6
  py-3
  rounded-2xl
  bg-gradient-to-r
  from-[#7E57C2]
  to-[#5E35B1]
  text-white
  font-semibold
  hover:shadow-lg
"
                      >
                        View Ticket
                      </button>

                      {booking.status !== "CANCELLED" && (
                        <button
                          onClick={() => handleCancel(booking.bookingId)}
                          className="
  px-6
  py-3
  rounded-2xl
  bg-red-500
  text-white
  font-semibold
  hover:bg-red-600
"
                        >
                          Cancel
                        </button>
                      )}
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

export default MyBookings;
