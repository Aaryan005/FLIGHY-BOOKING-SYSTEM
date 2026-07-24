import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import { createBooking } from "../../../api/bookingApi";
import { toast } from "sonner";

function BookingReview() {
  const navigate = useNavigate();
  const location = useLocation();

  const { flight, selectedSeats, passengers, additionalServices } =
    location.state || {};

  if (!flight) {
    if (!selectedSeats || selectedSeats.length === 0) {
      return (
        <>
          <Navbar />
          <div className="min-h-screen flex justify-center items-center">
            <h2 className="text-2xl font-bold">No seats selected.</h2>
          </div>
        </>
      );
    }
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <h2 className="text-2xl font-bold">No booking information found.</h2>
        </div>
      </>
    );
  }

  const user = JSON.parse(localStorage.getItem("user"));

  const userId = user?.userId || localStorage.getItem("userId");

  const totalFare =
    Number(flight?.baseFare || 0) +
    (selectedSeats?.reduce(
      (total, seat) => total + Number(seat.seatPrice || 0),
      0,
    ) || 0) +
    Number(additionalServices?.additionalCharges || 0);

  const handleBooking = async () => {
    try {
      const bookingRequest = {
        userId: Number(userId),

        flightId: flight.flightId,

        seatIds: selectedSeats.map((seat) => seat.seatId),

        numberOfPassengers: passengers.length,

        passengers,

        serviceIds: additionalServices?.serviceIds || [],

        extraBaggageKg: additionalServices?.extraBaggageKg || 0,
      };

      const response = await createBooking(bookingRequest);

      navigate("/booking-success", {
        replace: true,
        state: {
          booking: response.data,
        },
      });
    } catch (error) {
      console.error(error);

      toast.error("Booking failed. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF]">
        <div
          className="
          bg-gradient-to-r
          from-[#7E57C2]
          via-[#6C4BC4]
          to-[#5E35B1]
          text-white
          py-16
        "
        >
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-5xl font-bold">Review Booking</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          {/* FLIGHT */}

          <div
            className="
    bg-white
    rounded-[32px]
    border
    border-[#E9E5F5]
    p-8
    shadow-sm
    mb-6
  "
          >
            <h2 className="text-2xl font-bold mb-4">Flight</h2>

            <p>Flight Number : {flight.flightNumber}</p>

            <p>
              Route : {flight.sourceAirportCode}
              {" → "}
              {flight.destinationAirportCode}
            </p>

            <p>Journey Date : {flight.flightDate}</p>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
            <h2
              className="
      text-2xl
      font-bold
      mb-6
    "
            >
              Selected Seats
            </h2>

            <div className="space-y-3">
              {selectedSeats?.map((seat) => (
                <div
                  key={seat.seatId}
                  className="
          border
          border-[#E9E5F5]
          rounded-2xl
          p-5
          bg-[#FCFAFF]
        "
                >
                  <div>Seat : {seat.seatNumber}</div>
                  <div>Class : {seat.seatClass}</div>
                  <div>Type : {seat.seatType}</div>
                  <div>Price : ₹{seat.seatPrice}</div>
                </div>
              ))}
            </div>
          </div>
          {/* PASSENGERS */}

          <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
            <h2 className="text-2xl font-bold mb-4">Passengers</h2>

            {passengers?.map((passenger, index) => (
              <div key={index} className="mb-3">
                <strong>
                  {passenger.firstName} {passenger.lastName}
                </strong>

                <div>Age: {passenger.age}</div>

                <div>Gender: {passenger.gender}</div>
              </div>
            ))}
          </div>

          {/* SERVICES */}

          <div
            className="bg-white
rounded-[32px]
border
border-[#E9E5F5]
p-8
shadow-sm
mb-6"
          >
            <h2 className="text-2xl font-bold mb-4">Additional Services</h2>

            {additionalServices?.selectedServices?.length > 0 ? (
              <div className="space-y-3">
                {additionalServices.selectedServices.map((service) => (
                  <div
                    key={service.id}
                    className="
    flex
    justify-between
    items-center
    py-2
  "
                  >
                    <span>{service.serviceName}</span>

                    <span>₹{service.price}</span>
                  </div>
                ))}
                {additionalServices?.extraBaggageKg > 0 && (
                  <div className="flex justify-between">
                    <span>Extra Baggage</span>

                    <span>{additionalServices.extraBaggageKg} KG</span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500">No additional services selected</p>
            )}
          </div>

          {/* FARE */}

          <div
            className="
    bg-white
    rounded-[32px]
    p-8
    border
    border-[#E9E5F5]
    shadow-sm
  "
          >
            <h2 className="text-2xl font-bold mb-4">Fare Summary</h2>

            <div
              className="
    flex
    justify-between
    items-center
    py-3
  "
            >
              <span>Flight Fare</span>

              <span>₹{flight.baseFare}</span>
            </div>

            <div
              className="
    flex
    justify-between
    items-center
    py-3
  "
            >
              <span>Seat Charge</span>

              <span>
                ₹
                {selectedSeats?.reduce(
                  (total, seat) => total + Number(seat.seatPrice || 0),
                  0,
                ) || 0}
              </span>
            </div>

            {additionalServices?.selectedServices?.map((service) => (
              <div key={service.id} className="flex justify-between mb-2">
                <span>{service.serviceName}</span>

                <span>
                  {service.serviceCode === "EXTRA_BAGGAGE_PER_KG"
                    ? `₹${
                        Number(service.price) *
                        Number(additionalServices?.extraBaggageKg || 0)
                      }`
                    : `₹${service.price}`}
                </span>
              </div>
            ))}
            <div
              className="
    flex
    justify-between
    items-center
    mt-4
    p-4
    rounded-2xl
    bg-purple-50
    text-purple-700
    font-bold
  "
            >
              <span>Additional Services</span>

              <span>₹{additionalServices?.additionalCharges || 0}</span>
            </div>
            <div
              className="
    border-t
    border-[#E9E5F5]
    my-5
  "
            />
            <div
              className="
    flex
    justify-between
    items-center
    bg-gradient-to-r
    from-[#7E57C2]
    to-[#5E35B1]
    rounded-2xl
    p-5
    text-white
  "
            >
              <span className="text-lg font-semibold">Grand Total</span>

              <span className="text-3xl font-bold">₹{totalFare}</span>
            </div>
          </div>
          <div
            className="
    mt-6
    bg-green-50
    border
    border-green-200
    rounded-2xl
    p-4
  "
          >
            <p
              className="
      text-green-700
      font-semibold
    "
            >
              ✅ Secure Booking
            </p>

            <p
              className="
      text-green-600
      text-sm
      mt-1
    "
            >
              Your ticket will be generated instantly after confirmation.
            </p>
          </div>
          <button
            onClick={handleBooking}
            className="
  w-full
  mt-6
  py-5
  rounded-2xl
  bg-gradient-to-r
  from-[#7E57C2]
  to-[#5E35B1]
  text-white
  font-bold
  text-lg
  hover:shadow-xl
  hover:scale-[1.01]
  transition-all
"
          >
            Confirm & Generate Ticket →
          </button>
        </div>
      </div>
    </>
  );
}

export default BookingReview;
