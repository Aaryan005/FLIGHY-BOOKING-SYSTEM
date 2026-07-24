import { Link, useNavigate } from "react-router-dom";
import {
  FaPlaneDeparture,

} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.clear();

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        bg-white/70
shadow-sm
        backdrop-blur-lg
        border-b
        border-[#E9E5F5]
        backdrop-saturate-150
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          h-20
          flex
          items-center
          justify-between
        "
      >

        {/* LOGO */}

        <Link
          to="/"
          className="flex items-center gap-4"
        >

          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-linear-to-r
              from-[#7E57C2]
              to-[#5E35B1]
              flex
              items-center
              justify-center
              shadow-lg
            "
          >
            <FaPlaneDeparture
              className="text-white"
              size={20}
            />
          </div>

          <div>

            <h1
              className="
                text-2xl
                font-bold
                text-[#2D2D44]
              "
            >
              SkyWay
            </h1>

            <p
              className="
                text-xs
                text-[#6B7280]
              "
            >
              Discover More. Travel Better.
            </p>

          </div>

        </Link>

        {/* NAVIGATION */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-8
            font-medium
          "
        >

          <Link
            to="/"
            className="
              text-[#2D2D44]
              hover:text-[#7E57C2]
              transition
            "
          >
            Home
          </Link>

          <Link
            to="/search-flights"
            className="
              text-[#2D2D44]
              hover:text-[#7E57C2]
              transition
            "
          >
            Flights
          </Link>

          <Link
  to="/my-bookings"
  className="hover:text-[#D4AF37]"
>
  My Bookings
</Link>
<Link to="/track-ticket">
  Track Ticket
</Link>

          <Link
            to="/"
            className="
              text-[#2D2D44]
              hover:text-[#7E57C2]
              transition
            "
          >
            Destinations
          </Link>

          <Link
            to="/"
           className="
  relative
  text-[#2D2D44]
  font-medium
  hover:text-[#7E57C2]
  transition-all
  after:absolute
  after:left-0
  after:bottom-[-6px]
  after:w-0
  after:h-[2px]
  after:bg-[#7E57C2]
  after:transition-all
  hover:after:w-full
"
          >
            Offers
          </Link>

        </div>

        {/* RIGHT SIDE */}

        {!user ? (

          <div className="flex items-center gap-4">

            <Link
              to="/login"
              className="
                px-5
                py-2.5
                rounded-xl
                text-[#7E57C2]
                font-semibold
                hover:bg-[#F3EEFF]
                transition
              "
            >
              Login
            </Link>

            <Link
              to="/register"
              className="
                px-6
                py-3
                rounded-xl
                bg-[#7E57C2]
                text-white
                font-semibold
                shadow-md
                hover:bg-[#5E35B1]
                hover:-translate-y-0.5
                transition
              "
            >
              Create Account
            </Link>

          </div>

        ) : (

//           <div className="flex items-center gap-5">

//             <Link
//               to="/profile"
//               className="
//                 flex
//                 items-center
//                 gap-2
//                 text-[#2D2D44]
//                 font-medium
//                 hover:text-[#7E57C2]
//                 transition
//               "
//             >

//               {user?.profileImage ? (
//   <img
//     src={`http://localhost:8081${user.profileImage}`}
//     alt="Profile"
//     className="
//       w-8
//       h-8
//       rounded-full
//       object-cover
//       border
//       border-[#E9E5F5]
//     "
//   />
// ) : (
//   <FaUserCircle size={26} />
// )}

//               <span>
//                 {user.firstname ||
//                   "Profile"}
//               </span>

//             </Link>

//             <button
//               onClick={handleLogout}
//               className="
//                 px-5
//                 py-2.5
//                 rounded-xl
//                 bg-red-500
//                 text-white
//                 font-semibold
//                 hover:bg-red-600
//                 transition
//               "
//             >
//               Logout
//             </button>

//           </div>

<div className="flex items-center gap-4">

  <Link
    to="/profile"
    className="
      flex
      items-center
      gap-3
      px-3
      py-2
      rounded-2xl
      hover:bg-[#F8F4FF]
      transition-all
    "
  >

    {user?.profileImage ? (
  <img
    src={`http://localhost:8081${user.profileImage}`}
    alt="Profile"
    className="
      w-11
      h-11
      rounded-full
      object-cover
      border
      border-[#E9E5F5]
    "
  />
) : (
  <div
    className="
      w-11
 white
      font-bold
    "
  >
    {user?.firstname?.charAt(0)?.toUpperCase() || "U"}
  </div>
)}

    <div className="hidden md:block">

      <p
        className="
          text-sm
          text-gray-500
        "
      >
        Welcome Back
      </p>

      <p
        className="
          font-semibold
          text-[#2D2D44]
        "
      >
        {user.firstname}
      </p>

    </div>

  </Link>

  <button
    onClick={handleLogout}
    className="
      px-5
      py-2.5
      rounded-xl
      bg-gradient-to-r
      from-red-500
      to-red-600
      text-white
      font-semibold
      shadow-md
      hover:shadow-xl
      hover:-translate-y-0.5
      transition-all
    "
  >
    Logout
  </button>

</div>

        )}

      </div>
    </nav>
  );
}

export default Navbar;