import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import FlightSearch from "./pages/User/Flight/FlightSearch";
import FlightResults from "./pages/User/Flight/FlightResults";
import FlightDetails from "./pages/User/Flight/FlightDetails";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import AirportManagement from "./pages/admin/airport/AirportManagement";
import AddAirport from "./pages/admin/airport/AddAirport";
import EditAirport from "./pages/admin/airport/EditAirport";

import FlightManagement from "./pages/admin/flight/FlightManagement";
// import AddFlight from "./pages/admin/flight/AddFlight";
// import EditFlight from "./pages/admin/flight/EditFlight";
import AdminLayout from "./layouts/AdminLayout";

import BookingManagement from "./pages/admin/Booking/BookingManagement";
import ViewBooking from "./pages/admin/Booking/ViewBooking";
import AdminSeats from "./pages/admin/Seat/AdminSeats";
import BookingReview from "./pages/User/Booking/BookingReview";
import BookingSuccess from "./pages/User/Booking/BookingSuccess";
import MyBookings from "./pages/User/Booking/MyBookings";

import AdminServicePricing from "./pages/admin/AdditionalService/AdminServicePricing";

import AdditionalServices from "./pages/AdditionalServices";
import PassengerDetails from "./pages/PassengerDetails";


import SeatSelection from "./pages/User/Seat/SeatSelection";
import AdminAircraft from "./pages/Admin/Aircraft/AdminAircraft";
import AdminSchedule from "./pages/Admin/Schedule/AdminSchedule";
import AdminRoute from "./pages/Admin/Route/AdminRoute";



import Ticket from "./pages/User/Ticket/Ticket";
import PnrSearch from "./pages/User/PNR/PnrSearch";

function App() {
  return (
    <BrowserRouter>
      <Routes>

  {/* Public Routes */}

  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />

  <Route
    path="/edit-profile"
    element={<EditProfile />}
  />

  {/* Flight Module */}

  <Route
    path="/search-flights"
    element={<FlightSearch />}
  />

  <Route
    path="/flight-results"
    element={<FlightResults />}
  />

  <Route
    path="/flights/:flightId"
    element={<FlightDetails />}
  />

  {/* Booking Flow */}

  <Route
    path="/additional-services"
    element={<AdditionalServices />}
  />

  <Route
    path="/passenger-details"
    element={<PassengerDetails />}
  />

  {/* Admin Routes */}

  <Route
    path="/admin"
    element={<AdminLayout />}
  >

    <Route
      index
      element={<AdminDashboard />}
    />

    <Route
      path="airports"
      element={<AirportManagement />}
    />

    <Route
      path="airports/add"
      element={<AddAirport />}
    />

    <Route
      path="airports/edit/:airportId"
      element={<EditAirport />}
    />

    <Route
      path="flights"
      element={<FlightManagement />}
    />

    <Route
      path="bookings"
      element={<BookingManagement />}
    />

    <Route
      path="bookings/:bookingId"
      element={<ViewBooking />}
    />

    <Route
  path="/admin/service-pricing"
  element={<AdminServicePricing />}
/>

<Route
  path="/admin/seats"
  element={<AdminSeats />}
/>

<Route
  path="/admin/aircraft"
  element={<AdminAircraft />}
/>

<Route
  path="schedules"
  element={<AdminSchedule />}
 />

 <Route
  path="routes"
  element={<AdminRoute />}
 />

  </Route>
  <Route
  path="/booking-review"
  element={<BookingReview />}
/>

<Route
  path="/booking-success"
  element={<BookingSuccess />}
 />
<Route
  path="/my-bookings"
  element={<MyBookings />}
/>
 <Route
  path="/seat-selection/:flightId"
  element={<SeatSelection />}
/>

<Route
  path="/ticket/:bookingId"
  element={<Ticket />}
/>

<Route
  path="/track-ticket"
  element={<PnrSearch />}
/>

</Routes>
    </BrowserRouter>
  );
}

export default App;
