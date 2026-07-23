import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import {
  getAllFlights,
  generateFlights,
} from "../../../api/flightApi";

export default function AdminFlight() {

  const [flights, setFlights] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    const fetchData = async () => {
      try {

        const data =
          await getAllFlights();

        setFlights(data || []);

      } catch (error) {
        console.error(error);
      }
    };

    fetchData();

  }, []);

  const handleGenerateFlights =
    async () => {

      try {

        await generateFlights();

        const data =
          await getAllFlights();

        setFlights(data || []);

        toast.success(
          "Flights Generated Successfully"
        );

      } catch (error) {
        console.error(error);
      }
    };

  const filteredFlights =
    useMemo(() => {

      return flights.filter(
        (flight) =>
          flight.flightNumber
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    }, [flights, search]);

  const totalFlights =
    flights.length;

  const scheduledFlights =
    flights.filter(
      (flight) =>
        flight.status ===
        "SCHEDULED"
    ).length;

  const totalSeats =
    flights.reduce(
      (sum, flight) =>
        sum +
        (flight.totalSeats || 0),
      0
    );

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="mb-6">

        <h1 className="text-4xl font-bold text-purple-900">
          Flight Management
        </h1>

        <p className="text-gray-500">
          Generated Flights
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-6">

        <div className="bg-white rounded-3xl shadow p-6">
          <p>Total Flights</p>

          <h2 className="text-3xl font-bold text-purple-700">
            {totalFlights}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-6">
          <p>Scheduled Flights</p>

          <h2 className="text-3xl font-bold text-green-600">
            {scheduledFlights}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-6">
          <p>Total Seats</p>

          <h2 className="text-3xl font-bold text-amber-600">
            {totalSeats}
          </h2>
        </div>

      </div>

      <div className="bg-white rounded-3xl shadow p-6 mb-6 flex justify-between items-center">

        <input
          type="text"
          placeholder="Search Flight..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="border rounded-xl p-3 w-80"
        />

        <button
          onClick={
            handleGenerateFlights
          }
          className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-6
            py-3
            rounded-xl
          "
        >
          Generate Flights
        </button>

      </div>

      <div className="bg-white rounded-3xl shadow p-6 overflow-x-auto">

        <table className="w-full">

          <thead className="bg-purple-100">

            <tr>

              <th className="p-3">
                Flight No
              </th>

              <th className="p-3">
                Date
              </th>

              <th className="p-3">
                Route
              </th>

              <th className="p-3">
                Departure
              </th>

              <th className="p-3">
                Arrival
              </th>

              <th className="p-3">
                Seats
              </th>

              <th className="p-3">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredFlights.map(
              (flight) => (

                <tr
                  key={flight.flightId}
                  className="border-b"
                >

                  <td className="p-4 font-semibold">
                    {
                      flight.flightNumber
                    }
                  </td>

                  <td className="p-4">
                    {flight.flightDate}
                  </td>

                  <td className="p-4">
  {flight.sourceAirportId}
  {" → "}
  {flight.destinationAirportId}
</td>

                  <td className="p-4">
                    {
                      flight.departureTime
                    }
                  </td>

                  <td className="p-4">
                    {
                      flight.arrivalTime
                    }
                  </td>

                  <td className="p-4">
                    {
                      flight.availableSeats
                    }
                    {" / "}
                    {
                      flight.totalSeats
                    }
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        flight.status ===
                        "SCHEDULED"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {
                        flight.status
                      }
                    </span>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}