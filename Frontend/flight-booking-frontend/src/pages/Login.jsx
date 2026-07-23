import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaPlaneDeparture,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import { loginUser } from "../api/authApi";

function Login() {
  const navigate = useNavigate();

  const [message, setMessage] =
    useState("");

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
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
      const response =
        await loginUser(formData);

      localStorage.setItem(
        "userId",
        response.data.id
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.data
        )
      );

      setMessage(
        "Login Successful ✅"
      );

      setTimeout(() => {
        navigate("/");
      }, 500);

    } catch (error) {
      console.error(error);

      setMessage(
        "Invalid Email or Password ❌"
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
                <FaPlaneDeparture size={32} />
              </div>

              <h1 className="text-5xl font-bold">
                SkyWay
              </h1>

            </div>

            <h2
              className="
                text-6xl
                font-bold
                mt-12
                leading-tight
              "
            >
              Fly Beyond
              <br />
              Expectations
            </h2>

            <p
              className="
                mt-8
                text-xl
                text-white/90
                max-w-xl
              "
            >
              Seamless flight
              booking, secure
              payments, premium
              travel experiences and
              hassle-free management
              all in one platform.
            </p>

            <div className="mt-12 space-y-5 text-lg">

              <p>
                ✈ Lowest Fare Guarantee
              </p>

              <p>
                🛡 Secure Booking System
              </p>

              <p>
                🌍 Global Destinations
              </p>

              <p>
                ⭐ Premium Travel Experience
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
          "
        >
          <div
            className="
              bg-white/80
              backdrop-blur-lg
              border
              border-white/50
              w-full
              max-w-md
              rounded-[32px]
              shadow-2xl
              p-10
            "
          >
            <div className="text-center">

              <div
                className="
                  w-20
                  h-20
                  rounded-3xl
                  bg-[#F3EEFF]
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-6
                "
              >
                <FaPlaneDeparture
                  size={34}
                  className="text-[#7E57C2]"
                />
              </div>

              <h2
                className="
                  text-4xl
                  font-bold
                  text-[#2D2D44]
                "
              >
                Welcome Back
              </h2>

              <p
                className="
                  text-[#6B7280]
                  mt-3
                "
              >
                Login to continue your
                journey
              </p>

            </div>

            {message && (
              <div
                className={`
                  mt-5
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
              className="mt-8 space-y-5"
            >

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
                Login
              </button>

            </form>

            <p
              className="
                text-center
                mt-6
                text-[#6B7280]
              "
            >
              Don't have an account?

              <Link
                to="/register"
                className="
                  ml-2
                  font-semibold
                  text-[#7E57C2]
                "
              >
                Create Account
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;