import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

import {
  FaPlaneDeparture,
  FaShieldAlt,
  FaHeadset,
  FaGlobeAsia,
  FaArrowRight,
} from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  const routes = [
    {
      route: "Delhi → Mumbai",
      price: "₹2,999",
    },
    {
      route: "Delhi → Bengaluru",
      price: "₹3,499",
    },
    {
      route: "Mumbai → Chennai",
      price: "₹2,799",
    },
    {
      route: "Delhi → Dubai",
      price: "₹14,999",
    },
    {
      route: "Mumbai → Singapore",
      price: "₹18,999",
    },
    {
      route: "Hyderabad → Kolkata",
      price: "₹3,199",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF]">

        {/* HERO */}

        <section
          className="
            relative
            overflow-hidden
            bg-gradient-to-br
            from-[#7E57C2]
            via-[#6C4BC4]
            to-[#5E35B1]
            text-white
          "
        >

          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl" />

          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#D4AF37]/20 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">

            <div className="grid lg:grid-cols-2 gap-16 items-center">

              <div>

                <span
                  className="
                    px-5
                    py-2
                    rounded-full
                    bg-white/20
                    backdrop-blur-md
                  "
                >
                  Premium Flight Experience
                </span>

                <h1
  className="
    text-5xl
    md:text-6xl
    lg:text-7xl
    font-extrabold
    leading-[1.1]
    tracking-tight
    mt-8
  "
>
                  Discover
                  <br />
                  The World
                  <br />
                  With SkyWay
                </h1>

                <p
                  className="
                    mt-6
                    text-xl
                    text-white/90
                    max-w-xl
                  "
                >
                  Book flights effortlessly,
                  compare fares, explore
                  destinations worldwide and
                  experience premium travel.
                </p>
                
                <div className="flex gap-4 mt-10">

                  <button
                    onClick={() =>
                      navigate(
                        "/search-flights"
                      )
                    }
                    className="
                      px-8
                      py-4
                      rounded-2xl
                      bg-[#D4AF37]
                      text-[#2D2D44]
                      font-semibold
                      hover:scale-105
                      transition
                    "
                  >
                    Search Flights
                  </button>

                  <button
                    className="
                      px-8
                      py-4
                      rounded-2xl
                      border
                      border-white
                      hover:bg-white/10
                      transition
                    "
                  >
                    Explore Deals
                  </button>

                </div>

              </div>

              <div className="relative">

  <img
    src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200"
    alt="SkyWay Flight"
    className="
      rounded-[32px]
      shadow-2xl
      hover:scale-105
      transition
      duration-500
      w-full
    "
  />

</div>

            </div>

          </div>

        </section>

        {/* SEARCH */}

        {/* QUICK ACTIONS */}
<section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
  <div className="grid md:grid-cols-3 gap-6">

    {/* Search Flights */}
    <div
      onClick={() => navigate("/search-flights")}
      className="
        bg-white
        rounded-[32px]
        border
        border-[#E9E5F5]
        p-8
        shadow-xl
        cursor-pointer
        hover:-translate-y-2
        hover:shadow-2xl
        transition-all
      "
    >
      <div className="text-5xl mb-5">✈️</div>

      <h3 className="text-2xl font-bold text-[#2D2D44]">
        Search Flights
      </h3>

      <p className="text-gray-500 mt-3">
        Explore routes, compare fares, and book your next journey.
      </p>

      <div className="mt-6 flex items-center gap-2 text-[#7E57C2] font-semibold">
        Start Booking
        <FaArrowRight />
      </div>
    </div>

    {/* My Bookings */}
    <div
      onClick={() => navigate("/my-bookings")}
      className="
        bg-white
        rounded-[32px]
        border
        border-[#E9E5F5]
        p-8
        shadow-xl
        cursor-pointer
        hover:-translate-y-2
        hover:shadow-2xl
        transition-all
      "
    >
      <div className="text-5xl mb-5">🎫</div>

      <h3 className="text-2xl font-bold text-[#2D2D44]">
        My Bookings
      </h3>

      <p className="text-gray-500 mt-3">
        View upcoming trips, download tickets, and manage reservations.
      </p>

      <div className="mt-6 flex items-center gap-2 text-[#7E57C2] font-semibold">
        View Bookings
        <FaArrowRight />
      </div>
    </div>

    {/* My Profile */}
    <div
      onClick={() => navigate("/profile")}
      className="
        bg-white
        rounded-[32px]
        border
        border-[#E9E5F5]
        p-8
        shadow-xl
        cursor-pointer
        hover:-translate-y-2
        hover:shadow-2xl
        transition-all
      "
    >
      <div className="text-5xl mb-5">👤</div>

      <h3 className="text-2xl font-bold text-[#2D2D44]">
        My Profile
      </h3>

      <p className="text-gray-500 mt-3">
        Update personal details, profile picture, and preferences.
      </p>

      <div className="mt-6 flex items-center gap-2 text-[#7E57C2] font-semibold">
        Manage Profile
        <FaArrowRight />
      </div>
    </div>

  </div>
</section>

        {/* WHY SKYWAY */}

        <section className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-bold text-center text-[#2D2D44] mb-12">
            Why Fly With SkyWay?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white
border
border-[#E9E5F5]
rounded-3xl
p-8
shadow-sm
hover:shadow-xl
hover:-translate-y-2
transition-all
duration-300">

              <FaShieldAlt
                size={32}
                className="text-[#7E57C2]"
              />

              <h3 className="font-bold mt-4">
                Secure Payments
              </h3>

              <p className="text-[#6B7280] mt-2">
                Safe and encrypted
                transactions.
              </p>

            </div>

            <div className="bg-white border border-[#E9E5F5] p-8 rounded-3xl hover:-translate-y-2 transition">

              <FaPlaneDeparture
                size={32}
                className="text-[#7E57C2]"
              />

              <h3 className="font-bold mt-4">
                Lowest Fares
              </h3>

              <p className="text-[#6B7280] mt-2">
                Competitive prices every
                day.
              </p>

            </div>

            <div className="bg-white border border-[#E9E5F5] p-8 rounded-3xl hover:-translate-y-2 transition">

              <FaGlobeAsia
                size={32}
                className="text-[#7E57C2]"
              />

              <h3 className="font-bold mt-4">
                Global Destinations
              </h3>

              <p className="text-[#6B7280] mt-2">
                Reach destinations
                worldwide.
              </p>

            </div>

            <div className="bg-white border border-[#E9E5F5] p-8 rounded-3xl hover:-translate-y-2 transition">

              <FaHeadset
                size={32}
                className="text-[#7E57C2]"
              />

              <h3 className="font-bold mt-4">
                24/7 Support
              </h3>

              <p className="text-[#6B7280] mt-2">
                Travel assistance whenever
                needed.
              </p>

            </div>

          </div>

        </section>

        {/* POPULAR ROUTES */}

        <section className="max-w-7xl mx-auto px-6 pb-20">

          <h2 className="text-4xl font-bold text-center text-[#2D2D44] mb-12">
            Popular Routes
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {routes.map((item, index) => (

              <div
                key={index}
                className="
                  bg-white
                  border
                  border-[#E9E5F5]
                  rounded-3xl
                  p-6
                  hover:shadow-xl
                  hover:-translate-y-2
                  transition
                "
              >

                <h3 className="text-xl font-bold text-[#2D2D44]">
                  {item.route}
                </h3>

                <p className="text-[#6B7280] mt-3">
                  Starting From
                </p>

                <p className="text-3xl font-bold text-[#7E57C2] mt-2">
                  {item.price}
                </p>

                <button
                  className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    text-[#D4AF37]
                    font-semibold
                  "
                >
                  Book Now
                  <FaArrowRight />
                </button>

              </div>

            ))}

          </div>

        </section>

        {/* STATS */}

        <section className="py-20 bg-[#7E57C2] text-white">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid md:grid-cols-4 gap-8 text-center">

              <div>
                <h3 className="text-5xl font-bold">
                  ✈️ 5000+
                </h3>
                <p className="mt-2">
                  Flights
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-bold">
                 ✈️ 50+
                </h3>
                <p className="mt-2">
                  Airlines
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-bold">
                  🌎 50+
                </h3>
                <p className="mt-2">
                  Countries
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-bold">
                  ⭐ 100K+
                </h3>
                <p className="mt-2">
                  Travelers
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* CTA */}

        <section className="py-20">

          <div className="max-w-4xl mx-auto px-6 text-center">

            <h2 className="text-5xl font-bold text-[#2D2D44]">
              Ready For Your Next Trip?
            </h2>

            <p className="mt-6 text-lg text-[#6B7280]">
              Explore destinations, compare
              fares and start your journey
              today.
            </p>

            <button
              onClick={() =>
                navigate(
                  "/search-flights"
                )
              }
              className="
                mt-8
                px-10
                py-4
                rounded-2xl
                bg-[#7E57C2]
                text-white
                font-semibold
                hover:bg-[#5E35B1]
                transition
              "
            >
              Book Your Flight
            </button>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="bg-white border-t border-[#E9E5F5] py-12">

          <div className="max-w-7xl mx-auto px-6 text-center">

            <h2 className="text-3xl font-bold text-[#7E57C2]">
              SkyWay
            </h2>

            <p className="text-[#6B7280] mt-3">
              Discover More. Travel Better.
            </p>

            <p className="text-gray-400 mt-6">
              © 2026 SkyWay. All Rights Reserved.
            </p>

          </div>

        </footer>

      </div>
    </>
  );
}

export default Home;