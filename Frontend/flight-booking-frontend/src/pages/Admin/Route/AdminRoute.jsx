import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  getAllRoutes,
  createRoute,
  updateRoute,
  deleteRoute,
} from "../../../api/routeApi";

import {
  getAllAirports,
} from "../../../api/airportApi";

const initialForm = {
  sourceAirportId: "",
  destinationAirportId: "",
  distance: "",
  estimatedDuration: "",
  active: true,
};

export default function AdminRoute() {

  const [routes, setRoutes] = useState([]);
  const [airports, setAirports] = useState([]);

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  useEffect(() => {
    const fetchData = async () => {
      try {

        const routesData =
          await getAllRoutes();

        const airportsData =
          await getAllAirports();

        setRoutes(routesData || []);
        setAirports(
  Array.isArray(airportsData)
    ? airportsData
    : airportsData?.data || []
);


      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
  setFormData((prev) => ({
    ...prev,
    [e.target.name]:
      e.target.type === "checkbox"
        ? e.target.checked
        : e.target.value,
  }));
};

  const resetForm = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const payload = {
        sourceAirportId:
          Number(formData.sourceAirportId),

        destinationAirportId:
          Number(formData.destinationAirportId),

        distance:
          Number(formData.distance),

        estimatedDuration:
          Number(formData.estimatedDuration),

        active:
          formData.active,
      };

      if (
        payload.sourceAirportId ===
        payload.destinationAirportId
      ) {
      toast.error(
  "Source and destination airports cannot be the same. Please select a different destination."
);
        return;
      }

      if (editingId) {

        await updateRoute(
          editingId,
          payload
        );

      } else {

        await createRoute(
          payload
        );
      }

      const data =
        await getAllRoutes();

      setRoutes(data);

      resetForm();

    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (route) => {

    setEditingId(
      route.routeId
    );

    setFormData({
      sourceAirportId:
        route.sourceAirportId,

      destinationAirportId:
        route.destinationAirportId,

      distance:
        route.distance,

      estimatedDuration:
        route.estimatedDuration,

      active:
        route.active,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {

    if (
      !window.confirm(
        "Delete Route?"
      )
    ) {
      return;
    }

    try {

      await deleteRoute(id);

      const data =
        await getAllRoutes();

      setRoutes(data);

    } catch (error) {
      console.error(error);
    }
  };

  const filteredRoutes =
    useMemo(() => {

      return routes.filter(
        (route) =>
          route.sourceAirportCode
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          route.destinationAirportCode
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          route.sourceAirportName
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          route.destinationAirportName
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    }, [routes, search]);

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="mb-6">
        <h1 className="text-4xl font-bold text-purple-900">
          Route Management
        </h1>

        <p className="text-gray-500">
          Manage Airline Routes
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">

          {editingId
            ? "Update Route"
            : "Create Route"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-4"
        >

          <select
            name="sourceAirportId"
            value={
              formData.sourceAirportId
            }
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          >
            <option value="">
              Select Source Airport
            </option>

           {Array.isArray(airports) &&
  airports.map(
              (airport) => (
                <option
                  key={airport.airportId}
                  value={
                    airport.airportId
                  }
                >
                  {airport.airportCode}
                  {" - "}
                  {airport.airportName}
                </option>
              )
            )}
          </select>

          <select
            name="destinationAirportId"
            value={
              formData.destinationAirportId
            }
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          >
            <option value="">
              Select Destination Airport
            </option>

            {Array.isArray(airports) &&
  airports.map(
              (airport) => (
                <option
                  key={airport.airportId}
                  value={
                    airport.airportId
                  }
                >
                  {airport.airportCode}
                  {" - "}
                  {airport.airportName}
                </option>
              )
            )}
          </select>

          <input
            type="number"
            name="distance"
            placeholder="Distance KM"
            value={formData.distance}
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            name="estimatedDuration"
            placeholder="Duration Minutes"
            value={
              formData.estimatedDuration
            }
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleChange}
            />

            Active Route
          </label>

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-xl"
            >
              {editingId
                ? "Update"
                : "Create"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-5 py-2 rounded-xl"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

      <div className="bg-white rounded-3xl shadow p-6">

        <input
          type="text"
          placeholder="Search Route..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border rounded-xl p-3 w-full mb-4"
        />

        <table className="w-full">

          <thead className="bg-purple-100">
            <tr>

              <th className="p-3">
                Route
              </th>

              <th className="p-3">
                Distance
              </th>

              <th className="p-3">
                Duration
              </th>

              <th className="p-3">
                Status
              </th>

              <th className="p-3">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {filteredRoutes.map(
              (route) => (

                <tr
                  key={route.routeId}
                  className="border-b"
                >

                  <td className="p-4">
                    {route.sourceAirportCode}
                    {" → "}
                    {route.destinationAirportCode}
                  </td>

                  <td className="p-4">
                    {route.distance} KM
                  </td>

                  <td className="p-4">
                    {
                      route.estimatedDuration
                    }{" "}
                    Min
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        route.active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {route.active
                        ? "Active"
                        : "Inactive"}
                    </span>

                  </td>

                  <td className="p-4 flex gap-2">

                    <button
                      onClick={() =>
                        handleEdit(route)
                      }
                      className="bg-blue-600 text-white px-3 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          route.routeId
                        )
                      }
                      className="bg-red-600 text-white px-3 py-2 rounded-lg"
                    >
                      Delete
                    </button>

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