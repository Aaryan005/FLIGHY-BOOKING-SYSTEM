import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaPlane,
  FaBuilding,
  FaClipboardList,
  FaChartPie,
  FaSignOutAlt,
  // FaMapMarkerAlt,
  FaChair,
  FaCog,
} from "react-icons/fa";

function AdminLayout() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `
      flex
      items-center
      gap-3
      px-4
      py-3
      rounded-xl
      transition
      ${isActive ? "bg-[#F3EEFF] text-[#5E35B1]" : "hover:bg-[#F8F4FF]"}
    `;

  return (
    <div className="h-screen bg-[#FCFAFF] overflow-hidden">
      {/* NAVBAR */}

      <header
        className="
          sticky
          top-0
          z-50
          bg-white
          border-b
          border-[#E9E5F5]
          h-16
          flex
          items-center
          justify-between
          px-6
        "
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="
              p-2
              rounded-lg
              hover:bg-[#F3EEFF]
            "
          >
            {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>

          <h1
            className="
              text-2xl
              font-bold
              text-[#7E57C2]
            "
          >
            SkyWay Admin
          </h1>
        </div>

        <button
          onClick={logout}
          className="
            px-5
            py-2
            rounded-xl
            bg-[#D4AF37]
            text-white
            font-semibold
          "
        >
          Logout
        </button>
      </header>

      {/* SIDEBAR */}

      {sidebarOpen && (
        <>
          <div
            className="
              fixed
              inset-0
              bg-black/30
              z-40
            "
            onClick={() => setSidebarOpen(false)}
          />

<aside
  className="
    fixed
    top-16
    left-0
    w-72
    h-[calc(100vh-4rem)]
    bg-white
    border-r
    border-[#E9E5F5]
    z-50
    overflow-y-auto
    scrollbar-thin
    scrollbar-thumb-purple-300
    scrollbar-track-transparent
  "
>
  <div className="p-4 pb-24">
    <nav className="space-y-2">
      <NavLink
        to="/admin"
        end
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaChartPie />
        Dashboard
      </NavLink>

      <NavLink
        to="/admin/airports"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaBuilding />
        Airports
      </NavLink>

      <NavLink
        to="/admin/flights"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaPlane />
        Flights
      </NavLink>

      <NavLink
        to="/admin/seats"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaChair />
        Seats
      </NavLink>

      <NavLink
        to="/admin/aircraft"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaPlane />
        Aircraft
      </NavLink>

      <NavLink
        to="/admin/routes"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaClipboardList />
        Routes
      </NavLink>

      <NavLink
        to="/admin/schedules"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaClipboardList />
        Schedules
      </NavLink>

      <NavLink
        to="/admin/service-pricing"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaCog />
        Service Pricing
      </NavLink>

      <NavLink
        to="/admin/bookings"
        className={linkClass}
        onClick={() => setSidebarOpen(false)}
      >
        <FaClipboardList />
        Bookings
      </NavLink>
    </nav>
  </div>

  <button
    onClick={logout}
    className="
      absolute
      bottom-5
      left-4
      right-4
      flex
      items-center
      justify-center
      gap-2
      py-3
      rounded-xl
      bg-red-500
      text-white
    "
  >
    <FaSignOutAlt />
    Logout
  </button>
</aside>
        </>
      )}

      {/* CONTENT */}

      <main
  className="
    p-6
    h-[calc(100vh-4rem)]
    overflow-y-auto
  "
>
  <Outlet />
</main>
    </div>
  );
}

export default AdminLayout;
