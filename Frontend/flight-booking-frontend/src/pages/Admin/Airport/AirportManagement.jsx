import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAllAirports,
  deleteAirport,
} from "../../../api/airportApi";

function AirportManagement() {
  const navigate = useNavigate();

  const [airports, setAirports] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
const fetchAirports = async () => {
  try {
    const airportsData = await getAllAirports();
    return airportsData || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

useEffect(() => {
  const loadAirports = async () => {
    const airportsData = await fetchAirports();
    setAirports(airportsData);
  };

  loadAirports();
}, []);

 const handleDelete = async (airportId) => {
  const confirmDelete = window.confirm(
    "Delete this airport?"
  );

  if (!confirmDelete) return;

  try {
    await deleteAirport(airportId);

    const airportsData =
      await fetchAirports();

    setAirports(airportsData);
  } catch (error) {
    console.error(error);
  }
};

  const filteredAirports = useMemo(() => {
    return airports.filter(
      (airport) =>
        airport.airportName
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        airport.airportCode
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        airport.city
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        airport.country
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())
    );
  }, [airports, searchTerm]);

  const totalCharges = airports.reduce(
    (sum, airport) =>
      sum + Number(airport.airportCharge || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#FCFAFF]">

      <div className="max-w-7xl mx-auto py-2">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>

            <h1 className="text-4xl font-bold text-[#2D2D44]">
              Airport Management
            </h1>

            <p className="text-[#6B7280] mt-2">
              Manage airport records and charges
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/admin/airports/add")
            }
            className="
              px-6
              py-3
              rounded-2xl
              text-white
              font-semibold
              shadow-md
              bg-[#7E57C2]
              hover:bg-[#5E35B1]
              transition
            "
          >
            + Add Airport
          </button>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Total Airports
            </p>

            <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
              {airports.length}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Search Results
            </p>

            <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
              {filteredAirports.length}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Revenue Charges
            </p>

            <h2 className="text-3xl font-bold text-[#D4AF37] mt-2">
              ₹{totalCharges}
            </h2>

          </div>

          <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">

            <p className="text-[#6B7280]">
              Status
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              Active
            </h2>

          </div>

        </div>

        {/* SEARCH */}

        <div className="mb-6">

          <input
            type="text"
            placeholder="Search by airport name, code, city or country..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="
              w-full
              md:w-96
              p-4
              rounded-2xl
              border
              border-[#E9E5F5]
              bg-white
              focus:outline-none
              focus:ring-2
              focus:ring-[#B39DDB]
            "
          />

        </div>

        {/* TABLE */}

        <div className="bg-white border border-[#E9E5F5] rounded-3xl overflow-hidden shadow-sm">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="bg-[#F3EEFF] text-[#2D2D44]">

                  <th className="p-4 text-left">
                    ID
                  </th>

                  <th className="p-4 text-left">
                    Code
                  </th>

                  <th className="p-4 text-left">
                    Name
                  </th>

                  <th className="p-4 text-left">
                    City
                  </th>

                  <th className="p-4 text-left">
                    Country
                  </th>

                  <th className="p-4 text-left">
                    Charge
                  </th>

                  <th className="p-4 text-center">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredAirports.length > 0 ? (

                  filteredAirports.map((airport) => (

                    <tr
                      key={airport.airportId}
                      className="
                        border-t
                        border-[#E9E5F5]
                        hover:bg-[#F8F4FF]
                        transition
                      "
                    >

                      <td className="p-4">
                        {airport.airportId}
                      </td>

                      <td className="p-4 font-semibold text-[#7E57C2]">
                        {airport.airportCode}
                      </td>

                      <td className="p-4">
                        {airport.airportName}
                      </td>

                      <td className="p-4">
                        {airport.city}
                      </td>

                      <td className="p-4">
                        {airport.country}
                      </td>

                      <td className="p-4 font-medium">
                        ₹{airport.airportCharge}
                      </td>

                      <td className="p-4">

                        <div className="flex justify-center gap-2">

                          <button
                            onClick={() =>
                              navigate(
                                `/admin/airports/edit/${airport.airportId}`
                              )
                            }
                            className="
                              px-4
                              py-2
                              rounded-xl
                              text-white
                              bg-gradient-to-r
                              from-[#7E57C2]
                              to-[#5E35B1]
                              hover:opacity-90
                            "
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                airport.airportId
                              )
                            }
                            className="
                              px-4
                              py-2
                              rounded-xl
                              bg-red-500
                              text-white
                              hover:bg-red-600
                            "
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="7"
                      className="
                        text-center
                        p-10
                        text-[#6B7280]
                      "
                    >
                      No Airports Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AirportManagement;