import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getAllPricing } from "../api/servicePricingApi";

import Navbar from "../components/Navbar";

function AdditionalServices() {
  const navigate = useNavigate();
  const location = useLocation();

  const [services, setServices] = useState([]);

  const [selectedServiceIds, setSelectedServiceIds] = useState([]);

  const [extraBaggageKg, setExtraBaggageKg] = useState(0);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const response = await getAllPricing();

        console.log("Pricing Response", response);
        console.log("Pricing Data", response.data);

        setServices(response.data || []);
      } catch (error) {
        console.error(error);

        toast.error("Unable to load services");
      }
    };

    loadServices();
  }, []);

  const { flight, selectedSeats, passengers } = location.state || {};

  if (!flight) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex justify-center items-center">
          <h2 className="text-2xl font-bold">No booking information found.</h2>
        </div>
      </>
    );
  }

  const additionalCharges = services
    .filter((service) => selectedServiceIds.includes(service.id))
    .reduce((total, service) => {
      if (service.serviceCode === "EXTRA_BAGGAGE_PER_KG") {
        return total + Number(service.price) * Number(extraBaggageKg || 0);
      }

      return total + Number(service.price || 0);
    }, 0);

  const continueBooking = () => {
    if (!flight) {
      toast.error(
        "Flight information is missing. Please search and select a flight again.",
      );
      return;
    }

    navigate("/booking-review", {
      state: {
        flight,

        selectedSeats,

        passengers,

        additionalServices: {
          serviceIds: selectedServiceIds,

          extraBaggageKg,

          selectedServices: services.filter((service) =>
            selectedServiceIds.includes(service.id),
          ),

          additionalCharges,
        },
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

          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <span
              className="
        px-4
        py-2
        rounded-full
        bg-white/15
      "
            >
              ✈️ Enhance Your Journey
            </span>

            <h1
              className="
        text-5xl
        md:text-6xl
        font-bold
        mt-6
      "
            >
              Additional Services
            </h1>

            <p
              className="
        mt-4
        text-xl
        text-white/90
      "
            >
              Customize your travel experience with premium add-ons.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* SERVICES */}

            <div className="lg:col-span-2">
              <div
                className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-sm
                "
              >
                <h2
                  className="
                    text-2xl
                    font-bold
                    mb-6
                  "
                >
                  Select Services
                </h2>

                <p
                  className="
    text-gray-500
    mb-6
  "
                >
                  Choose optional services to make your journey more
                  comfortable.
                </p>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className={`
    border
    rounded-3xl
    p-6
    transition-all
    duration-300
    ${
      selectedServiceIds.includes(service.id)
        ? "border-[#7E57C2] bg-[#F8F4FF] shadow-lg"
        : "border-[#E9E5F5] bg-white hover:shadow-md"
    }
  `}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3
                            className="
      text-lg
      font-bold
      text-[#2D2D44]
    "
                          >
                            {service.serviceName}
                          </h3>

                          <p
                            className="
      text-sm
      text-gray-500
      mt-2
      leading-relaxed
    "
                          >
                            {service.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <span
                            className="
    text-xl
    font-bold
    text-[#7E57C2]
  "
                          >
                            {service.serviceCode === "EXTRA_BAGGAGE_PER_KG"
                              ? `₹${service.price}/KG`
                              : `₹${service.price}`}
                          </span>

                          <input
                            type="checkbox"
                            className="
  w-full
  p-4
  rounded-2xl
  border
  border-[#E9E5F5]
  focus:ring-2
  focus:ring-[#7E57C2]
  focus:outline-none
"
                            checked={selectedServiceIds.includes(service.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedServiceIds((prev) => [
                                  ...prev,
                                  service.id,
                                ]);
                              } else {
                                setSelectedServiceIds((prev) =>
                                  prev.filter((id) => id !== service.id),
                                );
                              }
                            }}
                          />
                        </div>
                      </div>

                      {service.serviceCode === "EXTRA_BAGGAGE_PER_KG" &&
                        selectedServiceIds.includes(service.id) && (
                          <div
                            className="
    mt-5
    p-4
    bg-white
    rounded-2xl
    border
    border-[#E9E5F5]
  "
                          >
                            <label className="font-medium block mb-2">
                              Extra Baggage (KG)
                            </label>

                            <input
                              type="number"
                              min="1"
                              value={extraBaggageKg}
                              onChange={(e) =>
                                setExtraBaggageKg(Number(e.target.value))
                              }
                              className="
  w-full
  p-4
  rounded-2xl
  border
  border-[#E9E5F5]
  focus:ring-2
  focus:ring-[#7E57C2]
  focus:outline-none
"
                              placeholder="Enter baggage weight"
                            />
                          </div>
                        )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SUMMARY */}

            <div>
              <div
                className="
  bg-white
  rounded-[32px]
  p-8
  shadow-xl
  border
  border-[#E9E5F5]
  sticky
  top-24
"
              >
                {selectedSeats?.length > 0 && (
                  <div
                    className="
    mb-6
    p-4
    rounded-2xl
    bg-[#F8F4FF]
  "
                  >
                    <h3
                      className="
      font-bold
      text-[#2D2D44]
      mb-3
    "
                    >
                      Selected Seats
                    </h3>

                    <div className="space-y-2">
                      {selectedSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          className="
            flex
            justify-between
          "
                        >
                          <span>{seat.seatNumber}</span>

                          <span>₹{seat.seatPrice}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className="
    mb-6
    p-5
    rounded-2xl
    bg-gradient-to-r
    from-green-50
    to-emerald-50
    border
    border-green-200
  "
                >
                  <p
                    className="
      font-bold
      text-green-700
    "
                  >
                    Selected Add-ons
                  </p>

                  <p
                    className="
      text-sm
      text-green-600
      mt-1
    "
                  >
                    {selectedServiceIds.length} service(s) selected
                  </p>
                </div>
                <h2
                  className="
    text-2xl
    font-bold
    text-[#2D2D44]
    mb-6
  "
                >
                  Fare Summary
                </h2>

                <div
                  className="
    flex
    justify-between
    items-center
    p-4
    rounded-2xl
    bg-[#F8F4FF]
    mb-3
  "
                >
                  <span className="font-medium">Flight Fare</span>

                  <span className="font-semibold">₹{flight?.baseFare}</span>
                </div>
                <div
                  className="
    flex
    justify-between
    items-center
    p-4
    rounded-2xl
    bg-[#F8F4FF]
    mb-3
  "
                >
                  <span className="font-medium">Seat Charge</span>

                  <span className="font-semibold">
                    ₹
                    {selectedSeats?.reduce(
                      (total, seat) => total + Number(seat.seatPrice || 0),
                      0,
                    ) || 0}
                  </span>
                </div>

                {services
                  .filter((service) => selectedServiceIds.includes(service.id))
                  .map((service) => (
                    <div
                      key={service.id}
                      className="
        flex
        justify-between
        items-center
        p-4
        rounded-2xl
        bg-[#F8F4FF]
        mb-3
      "
                    >
                      <span className="font-medium">{service.serviceName}</span>

                      <span className="font-semibold">
                        {service.serviceCode === "EXTRA_BAGGAGE_PER_KG"
                          ? `₹${
                              Number(service.price) *
                              Number(extraBaggageKg || 0)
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
    p-4
    rounded-2xl
    bg-purple-50
    text-purple-700
    font-bold
    mb-3
  "
                >
                  <span>Additional Services Total</span>

                  <span>₹{additionalCharges}</span>
                </div>

                <hr className="my-4" />

                <div
                  className="
    flex
    justify-between
    items-center
    p-5
    rounded-2xl
    bg-gradient-to-r
    from-[#7E57C2]
    to-[#5E35B1]
    text-white
    mt-4
  "
                >
                  <span className="text-lg">Grand Total</span>

                  <span className="text-3xl font-bold">
                    ₹
                    {Number(flight?.baseFare || 0) +
                      (selectedSeats?.reduce(
                        (total, seat) => total + Number(seat.seatPrice || 0),
                        0,
                      ) || 0) +
                      additionalCharges}
                  </span>
                </div>

                <button
                  onClick={continueBooking}
                  className="
  mt-6
  w-full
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
                  Review Booking →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdditionalServices;
