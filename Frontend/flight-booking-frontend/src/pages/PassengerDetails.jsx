import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import Navbar from "../components/Navbar";

function PassengerDetails() {
  const navigate = useNavigate();

  const location = useLocation();

  const {
    flight,
    selectedSeats,
    passengers: passengerCount,
    additionalCharges,
  } = location.state || {};

  const [passengers, setPassengers] = useState(
    Array.from(
      {
        length: passengerCount || 1,
      },
      () => ({
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
      }),
    ),
  );

  const handleChange = (index, field, value) => {
    const updated = [...passengers];

    updated[index][field] = value;

    setPassengers(updated);
  };

  const handleContinue = () => {
    const hasEmptyFields = passengers.some(
      (passenger) =>
        !passenger.firstName ||
        !passenger.lastName ||
        !passenger.age ||
        !passenger.gender,
    );

    if (hasEmptyFields) {
      toast.error("Please fill all passenger details.");
      return;
    }

    const bookingPassengers = passengers.map((passenger, index) => ({
      firstName: passenger.firstName,
      lastName: passenger.lastName,
      age: Number(passenger.age),
      gender: passenger.gender,
      seatId: selectedSeats[index]?.seatId,
    }));

    navigate("/additional-services", {
      state: {
        flight,
        selectedSeats,
        passengers: bookingPassengers,
      },
    });
  };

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
        px-4
        py-2
        rounded-full
        bg-white/15
        text-sm
      "
    >
      ✈️ Passenger Information
    </span>

    <h1
      className="
        text-5xl
        md:text-6xl
        font-bold
        mt-6
      "
    >
      Traveller Details
    </h1>

    <p
      className="
        mt-4
        text-xl
        text-white/90
      "
    >
      Complete passenger information
      before booking confirmation.
    </p>

  </div>

</div>

        <div className="max-w-6xl mx-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* PASSENGER FORM */}

            <div className="lg:col-span-2">
              {passengers.map((passenger, index) => (
                <div
                  key={index}
                  className="
  bg-white
  rounded-[32px]
  p-8
  shadow-sm
  border
  border-[#E9E5F5]
  mb-6
  hover:shadow-lg
  transition-all
"
                >
                  <div className="flex justify-between items-center mb-6">

  <div>

    <h2
      className="
        text-2xl
        font-bold
        text-[#2D2D44]
      "
    >
      Passenger {index + 1}
    </h2>

    <p className="text-gray-500 text-sm mt-1">

      Seat:
      {" "}
      {selectedSeats?.[index]?.seatNumber}

    </p>

  </div>

  <div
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
    Traveller
  </div>

</div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={passenger.firstName}
                      onChange={(e) =>
                        handleChange(index, "firstName", e.target.value)
                      }
                      className="
    p-4
border
border-[#E9E5F5]
rounded-2xl
bg-[#FCFAFF]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
transition-all
  "
                    />

                    <input
                      type="text"
                      placeholder="Last Name"
                      value={passenger.lastName}
                      onChange={(e) =>
                        handleChange(index, "lastName", e.target.value)
                      }
                      className="
    p-4
border
border-[#E9E5F5]
rounded-2xl
bg-[#FCFAFF]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
transition-all
  "
                    />

                    <input
                      type="number"
                      min="1"
                      placeholder="Age"
                      value={passenger.age}
                      onChange={(e) =>
                        handleChange(index, "age", e.target.value)
                      }
                      className="
                          p-4
border
border-[#E9E5F5]
rounded-2xl
bg-[#FCFAFF]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
transition-all
                        "
                    />

                    <select
                      value={passenger.gender}
                      onChange={(e) =>
                        handleChange(index, "gender", e.target.value)
                      }
                      className="
                          p-4
border
border-[#E9E5F5]
rounded-2xl
bg-[#FCFAFF]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
transition-all
                        "
                    >
                      <option value="">Select Gender</option>

                      <option value="MALE">Male</option>

                      <option value="FEMALE">Female</option>

                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                </div>
              ))}
<div
  className="
    bg-gradient-to-r
    from-[#F5F3FF]
    to-[#EDE9FE]
    text-[#5E35B1]
    p-5
    rounded-2xl
    text-center
    font-semibold
    text-lg
    border
    border-[#D9CCFF]
  "
>
  👥 Total Passengers :
  {" "}
  {passengerCount}
</div>
            </div>

            {/* SUMMARY */}

            <div>
              <div
                className="
                  bg-white
                  rounded-3xl
                  shadow-sm
                  p-6
                  sticky
                  top-24
                "
              >
                {selectedSeats?.[0] && (
                  <div className="mb-6 bg-[#F8F4FF] p-4 rounded-2xl">
                    <h3 className="font-bold text-[#2D2D44] mb-3">
                      Selected Seat
                    </h3>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>Seat: {selectedSeats?.[0].seatNumber}</div>

                      <div>Class: {selectedSeats?.[0].seatClass}</div>

                      <div>Type: {selectedSeats?.[0].seatType}</div>

                      <div>Price: ₹{selectedSeats?.[0].seatPrice}</div>
                    </div>
                  </div>
                )}
                <h2
  className="
    text-2xl
    font-bold
    text-[#2D2D44]
    mb-6
  "
>
  Booking Summary
</h2>

<div
  className="
    bg-[#F8F4FF]
    rounded-2xl
    p-4
    mb-6
  "
>

  <p className="text-sm text-gray-500">
    Flight
  </p>

  <h3
    className="
      font-bold
      text-[#7E57C2]
      text-xl
    "
  >
    {flight?.flightNumber}
  </h3>

</div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Flight</span>

                    <span>{flight?.flightNumber}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Route</span>

                    <span>
                      {flight?.sourceCity}
                      {" → "}
                      {flight?.destinationCity}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Passengers</span>

                    <span>{passengers.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Seat</span>
                    <span>
                      {selectedSeats?.map((seat) => seat.seatNumber).join(", ")}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Seat Class</span>

                    <span>{selectedSeats?.[0]?.seatClass}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Seat Charge</span>

                    <span>
                      ₹
                      {selectedSeats?.reduce(
                        (total, seat) => total + Number(seat.seatPrice || 0),
                        0,
                      ) || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Flight Fare</span>

                    <span>₹{flight?.baseFare}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Extras</span>

                    <span>₹{additionalCharges}</span>
                  </div>
                </div>

                <hr className="my-6" />

                <div
  className="
    flex
    justify-between
    items-center
    bg-[#F8F4FF]
    p-4
    rounded-2xl
    text-2xl
    font-bold
  "
>
                  <span>Total</span>

                  <span>
                    ₹
                    {Number(flight?.baseFare || 0) +
                      (selectedSeats?.reduce(
                        (total, seat) => total + Number(seat.seatPrice || 0),
                        0,
                      ) || 0) +
                      Number(additionalCharges || 0)}
                  </span>
                </div>

                <button
                  onClick={handleContinue}
                  className="
  w-full
  mt-6
  py-4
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
                  Continue To Additional Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PassengerDetails;
