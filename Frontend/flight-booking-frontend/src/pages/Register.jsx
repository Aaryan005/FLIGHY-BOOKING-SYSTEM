import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaPlaneDeparture,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaVenusMars,
} from "react-icons/fa";

import { registerUser } from "../api/authApi";

function Register() {
  const navigate = useNavigate();

  const [message, setMessage] =
    useState("");

  const [formData, setFormData] =
    useState({
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      phone: "",
      age: "",
      gender: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(formData);

      setMessage(
        "Registration Successful ✅"
      );

      setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1000);

    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message ||
          "Registration Failed ❌"
      );
    }
  };

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-[#FCFAFF]
        via-[#F3EEFF]
        to-[#FFF8E6]
      "
    >
      <div className="grid lg:grid-cols-2 min-h-screen">

        {/* LEFT PANEL */}

        <div
          className="
            hidden
            lg:flex
            flex-col
            justify-center
            px-20
            bg-gradient-to-br
            from-[#7E57C2]
            via-[#6C4BC4]
            to-[#5E35B1]
            text-white
            relative
            overflow-hidden
          "
        >

          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-3xl" />

          <div className="relative z-10">

            <div className="flex items-center gap-4">

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-white/20
                  flex
                  items-center
                  justify-center
                "
              >
                <FaPlaneDeparture size={30} />
              </div>

              <h1 className="text-5xl font-bold">
                SkyWay
              </h1>

            </div>

            <h2
              className="
                text-5xl
                font-bold
                mt-12
                leading-tight
              "
            >
              Start Your
              <br />
              Next Adventure
            </h2>

            <p
              className="
                mt-8
                text-xl
                text-white/90
                max-w-xl
              "
            >
              Join SkyWay and enjoy
              premium flight booking,
              secure payments and a
              seamless travel
              experience.
            </p>

            <div className="mt-12 space-y-5 text-lg">

              <p>
                ✈ Fast Flight Booking
              </p>

              <p>
                🎟 Best Fare Deals
              </p>

              <p>
                🔒 Secure Payments
              </p>

              <p>
                🌍 Worldwide Destinations
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div
          className="
            flex
            items-center
            justify-center
            px-6
            py-10
          "
        >

          <div
            className="
              bg-white/80
              backdrop-blur-lg
              border
              border-white/50
              shadow-2xl
              rounded-[32px]
              p-10
              w-full
              max-w-2xl
            "
          >

            <div className="text-center mb-8">

              <div
                className="
                  w-20
                  h-20
                  rounded-3xl
                  bg-[#F3EEFF]
                  mx-auto
                  flex
                  items-center
                  justify-center
                  mb-5
                "
              >
                <FaPlaneDeparture
                  size={34}
                  className="text-[#7E57C2]"
                />
              </div>

              <h2 className="text-4xl font-bold text-[#2D2D44]">
                Create Account
              </h2>

              <p className="text-[#6B7280] mt-3">
                Join SkyWay and start
                exploring the world
              </p>

            </div>

            {message && (
              <div
                className={`
                  mb-6
                  p-4
                  rounded-2xl
                  text-center
                  font-medium
                  ${
                    message.includes(
                      "Successful"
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
              className="space-y-5"
            >

              <div className="grid md:grid-cols-2 gap-4">

                <div className="relative">

                  <FaUser
                    className="
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-[#7E57C2]
                    "
                  />

                  <input
                    type="text"
                    name="firstname"
                    placeholder="First Name"
                    value={formData.firstname}
                    onChange={handleChange}
                    required
                    className="
                      w-full
                      pl-12
                      pr-4
                      py-4
                      rounded-2xl
                      border
                      border-[#E9E5F5]
                      focus:outline-none
                      focus:ring-2
                      focus:ring-[#B39DDB]
                    "
                  />

                </div>

                <div className="relative">

                  <FaUser
                    className="
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-[#7E57C2]
                    "
                  />

                  <input
                    type="text"
                    name="lastname"
                    placeholder="Last Name"
                    value={formData.lastname}
                    onChange={handleChange}
                    required
                    className="
                      w-full
                      pl-12
                      pr-4
                      py-4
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

              <div className="relative">

                <FaEnvelope
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-[#7E57C2]
                  "
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    pl-12
                    pr-4
                    py-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

              </div>

              <div className="relative">

                <FaLock
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-[#7E57C2]
                  "
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    pl-12
                    pr-4
                    py-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

              </div>

              <div className="relative">

                <FaPhone
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-[#7E57C2]
                  "
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    pl-12
                    pr-4
                    py-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                  "
                />

              </div>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  className="
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#B39DDB]
                  "
                />

                <div className="relative">

                  <FaVenusMars
                    className="
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-[#7E57C2]
                    "
                  />

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    className="
                      w-full
                      pl-12
                      pr-4
                      py-4
                      rounded-2xl
                      border
                      border-[#E9E5F5]
                    "
                  >
                    <option value="">
                      Select Gender
                    </option>

                    <option value="MALE">
                      Male
                    </option>

                    <option value="FEMALE">
                      Female
                    </option>

                  </select>

                </div>

              </div>

              <button
                type="submit"
                className="
                  w-full
                  py-4
                  rounded-2xl
                  bg-[#7E57C2]
                  hover:bg-[#5E35B1]
                  text-white
                  font-semibold
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                Create Account
              </button>

            </form>

            <p className="text-center mt-6 text-[#6B7280]">

              Already have an account?

              <Link
                to="/login"
                className="
                  ml-2
                  font-semibold
                  text-[#7E57C2]
                "
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;