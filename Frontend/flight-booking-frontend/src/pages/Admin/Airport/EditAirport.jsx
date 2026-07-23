import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getAirportById,
  updateAirport,
} from "../../../api/airportApi";

function EditAirport() {
  const { airportId } = useParams();

  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const [airport, setAirport] = useState({
    airportCode: "",
    airportName: "",
    city: "",
    country: "",
    airportCharge: "",
  });

  useEffect(() => {
    const loadAirport = async () => {
      try {
        const response =
          await getAirportById(
            airportId
          );

        setAirport({
          airportCode:
            response.data.airportCode || "",

          airportName:
            response.data.airportName || "",

          city:
            response.data.city || "",

          country:
            response.data.country || "",

          airportCharge:
            response.data.airportCharge || "",
        });
      } catch (error) {
        console.error(
          "Fetch Airport Error:",
          error
        );
      }
    };

    loadAirport();
  }, [airportId]);

  const handleChange = (e) => {
    setAirport({
      ...airport,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateAirport(
        airportId,
        airport
      );

      setMessage(
        "Airport Updated Successfully ✅"
      );

      setTimeout(() => {
        navigate(
          "/admin/airports"
        );
      }, 1000);

    } catch (error) {
      console.error(
        "Update Error:",
        error
      );

      setMessage(
        "Update Failed ❌"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAFF]">

      <div className="max-w-4xl mx-auto">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-[#2D2D44]">
            Edit Airport
          </h1>

          <p className="text-[#6B7280] mt-2">
            Update airport information and charges
          </p>

        </div>

        {/* Form Card */}

        <div
          className="
            bg-white
            border
            border-[#E9E5F5]
            rounded-3xl
            p-8
            shadow-sm
          "
        >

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

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-[#2D2D44]
                  "
                >
                  Airport Code
                </label>

                <input
                  type="text"
                  name="airportCode"
                  value={airport.airportCode}
                  onChange={handleChange}
                  placeholder="DEL"
                  required
                  className="
                    w-full
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

              </div>

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-[#2D2D44]
                  "
                >
                  Airport Name
                </label>

                <input
                  type="text"
                  name="airportName"
                  value={airport.airportName}
                  onChange={handleChange}
                  placeholder="Airport Name"
                  required
                  className="
                    w-full
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-[#2D2D44]
                  "
                >
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={airport.city}
                  onChange={handleChange}
                  placeholder="City"
                  required
                  className="
                    w-full
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

              </div>

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-[#2D2D44]
                  "
                >
                  Country
                </label>

                <input
                  type="text"
                  name="country"
                  value={airport.country}
                  onChange={handleChange}
                  placeholder="Country"
                  required
                  className="
                    w-full
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

              </div>

            </div>

            <div>

              <label
                className="
                  block
                  mb-2
                  text-sm
                  font-medium
                  text-[#2D2D44]
                "
              >
                Airport Charge (₹)
              </label>

              <input
                type="number"
                step="0.01"
                name="airportCharge"
                value={airport.airportCharge}
                onChange={handleChange}
                placeholder="500"
                required
                className="
                  w-full
                  p-4
                  rounded-2xl
                  border
                  border-[#E9E5F5]
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#B39DDB]
                "
              />

            </div>

            {/* Buttons */}

            <div className="flex gap-4">

              <button
                type="submit"
                className="
                  flex-1
                  py-4
                  rounded-2xl
                  text-white
                  font-semibold
                  bg-[#7E57C2]
                  hover:bg-[#5E35B1]
                  transition
                "
              >
                Update Airport
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/admin/airports"
                  )
                }
                className="
                  px-6
                  py-4
                  rounded-2xl
                  border
                  border-[#D4AF37]
                  text-[#D4AF37]
                  font-semibold
                  hover:bg-[#FFF8E6]
                  transition
                "
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditAirport;