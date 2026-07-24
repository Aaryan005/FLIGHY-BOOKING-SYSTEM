import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import { useEffect } from "react";

function BookingSuccess() {

  const navigate = useNavigate();
  const location = useLocation();
useEffect(() => {
  window.history.pushState(null, "", window.location.href);

  const handleBackButton = () => {
    navigate("/", { replace: true });
  };

  window.addEventListener("popstate", handleBackButton);

  return () => {
    window.removeEventListener("popstate", handleBackButton);
  };
}, [navigate]);

  const { booking } = location.state || {};

  if (!booking) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <h2>No Booking Found</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F8F7FC] flex items-center justify-center p-6">

        <div
  className="
    bg-white
    rounded-[40px]
    shadow-2xl
    p-10
    max-w-3xl
    w-full
    text-center
    border
    border-[#E9E5F5]
  "
>

          <div
  className="
    w-24
    h-24
    mx-auto
    rounded-full
    bg-green-100
    flex
    items-center
    justify-center
    text-5xl
    mb-6
  "
>
  ✅
</div>

          <h1
  className="
    text-5xl
    font-bold
    text-green-600
  "
>
  Booking Confirmed
</h1>

<p
  className="
    text-gray-500
    mt-4
    text-lg
  "
>
  Your flight has been booked successfully.
  Your ticket is ready.
</p>

          <div
  className="
    mt-10
    bg-[#F8F4FF]
    rounded-3xl
    p-6
    text-left
  "
>

  <h3
    className="
      text-xl
      font-bold
      mb-5
      text-[#2D2D44]
    "
  >
    Booking Information
  </h3>

  <div className="space-y-4">

    <div className="flex justify-between">
      <span className="text-gray-500">
        Booking ID
      </span>

      <span className="font-semibold">
        #{booking.bookingId}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-gray-500">
        Status
      </span>

      <span
        className="
          px-3
          py-1
          rounded-full
          bg-green-100
          text-green-700
          text-sm
          font-semibold
        "
      >
        {booking.status}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-gray-500">
        Flight ID
      </span>

      <span className="font-semibold">
        {booking.flightId}
      </span>
    </div>

  </div>

</div><div
  className="
    mt-6
    bg-green-50
    border
    border-green-200
    rounded-2xl
    p-5
  "
>

  <p
    className="
      text-green-700
      font-semibold
    "
  >
    🎉 Ticket Generated Successfully
  </p>

  <p
    className="
      text-green-600
      text-sm
      mt-2
    "
  >
    You can now view your ticket
    or manage your booking anytime.
  </p>

</div>


          <div
  className="
    mt-10
    flex
    flex-col
    md:flex-row
    gap-4
  "
>

            <button
              onClick={() =>
                navigate("/my-bookings")
              }
              className="
  flex-1
  py-4
  rounded-2xl
  bg-gradient-to-r
  from-[#7E57C2]
  to-[#5E35B1]
  text-white
  font-semibold
  hover:shadow-xl
  transition-all
"
            >
              My Bookings
            </button>

            <button
              onClick={() =>
                navigate(
                  `/ticket/${booking.bookingId}`
                )
              }
              className="
  flex-1
  py-4
  rounded-2xl
  border-2
  border-[#7E57C2]
  text-[#7E57C2]
  font-semibold
  hover:bg-[#F8F4FF]
  transition-all
"
            >
              View Ticket
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default BookingSuccess;