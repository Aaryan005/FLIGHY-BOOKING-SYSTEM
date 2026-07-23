import { useEffect, useMemo, useState } from "react";

import {
  getAllSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} from "../../../api/scheduleApi";

import { getAllRoutes } from "../../../api/routeApi";

import { getAllAircraft } from "../../../api/aircraftApi";

const initialForm = {
  flightNumber: "",
  routeId: "",
  aircraftId: "",
  departureTime: "",
  arrivalTime: "",
  operatingDays: "",
  active: true,
};

export default function AdminSchedule() {

  const [schedules, setSchedules] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [aircraftList, setAircraftList] = useState([]);

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const schedulesData =
          await getAllSchedules();

        const routesData =
          await getAllRoutes();

        const aircraftData =
          await getAllAircraft();

        setSchedules(
          schedulesData || []
        );

        setRoutes(
          routesData || []
        );

        setAircraftList(
          aircraftData || []
        );

      } catch (error) {
        console.error(error);
      }
    };

    fetchData();

  }, []);

//   const handleChange = (e) => {

//     const {
//       name,
//       value,
//       checked,
//       type,
//     } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       type === "checkbox"
//           ? checked
//           : value,
//     }));
//   };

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
        ...formData,
        routeId: Number(formData.routeId),
        aircraftId: Number(formData.aircraftId),
      };

      if (editingId) {

        await updateSchedule(
          editingId,
          payload
        );

      } else {

        await createSchedule(
          payload
        );
      }

      const data =
        await getAllSchedules();

      setSchedules(data);

      resetForm();

    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (schedule) => {

    setEditingId(
      schedule.scheduleId
    );

    setFormData({
      flightNumber:
        schedule.flightNumber,

      routeId:
        schedule.routeId,

      aircraftId:
        schedule.aircraftId,

      departureTime:
        schedule.departureTime,

      arrivalTime:
        schedule.arrivalTime,

      operatingDays:
        schedule.operatingDays,

      active:
        schedule.active,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (
    id
  ) => {

    if (
      !window.confirm(
        "Delete Schedule?"
      )
    ) {
      return;
    }

    try {

      await deleteSchedule(id);

      const data =
        await getAllSchedules();

      setSchedules(data);

    } catch (error) {
      console.error(error);
    }
  };

  const filteredSchedules =
    useMemo(() => {

      return schedules.filter(
        (schedule) =>
          schedule.flightNumber
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    }, [schedules, search]);

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="mb-6">

        <h1 className="text-4xl font-bold text-purple-900">
          Schedule Management
        </h1>

        <p className="text-gray-500">
          Manage Flight Schedules
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">

          {editingId
            ? "Update Schedule"
            : "Create Schedule"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-4"
        >

          <input
            type="text"
            name="flightNumber"
            placeholder="Flight Number"
            value={formData.flightNumber}
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          />

          <select
            name="routeId"
            value={formData.routeId}
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          >

            <option value="">
              Select Route
            </option>

            {routes.map((route) => (

              <option
                key={route.routeId}
                value={route.routeId}
              >
                {route.sourceAirportCode}
                {" → "}
                {route.destinationAirportCode}
              </option>

            ))}

          </select>

          <select
            name="aircraftId"
            value={formData.aircraftId}
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          >

            <option value="">
              Select Aircraft
            </option>

            {aircraftList.map(
              (aircraft) => (

                <option
                  key={aircraft.aircraftId}
                  value={aircraft.aircraftId}
                >
                  {aircraft.aircraftCode}
                  {" - "}
                  {aircraft.model}
                </option>

              )
            )}

          </select>

          <input
            type="time"
            name="departureTime"
            value={formData.departureTime}
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          />

          <input
            type="time"
            name="arrivalTime"
            value={formData.arrivalTime}
            onChange={handleChange}
            required
            className="border rounded-xl p-3"
          />

          <input
            type="text"
            name="operatingDays"
            placeholder="MON,TUE,WED,THU,FRI"
            value={formData.operatingDays}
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

            Active Schedule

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

      <div className="bg-white rounded-3xl shadow p-6 mb-6">

        <input
          type="text"
          placeholder="Search Flight Number..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border rounded-xl p-3"
        />

      </div>

      <div className="bg-white rounded-3xl shadow p-6 overflow-x-auto">

        <table className="w-full">

          <thead className="bg-purple-100">

            <tr>

              <th className="p-3">
                Flight No
              </th>

              <th className="p-3">
                Route
              </th>

              <th className="p-3">
                Aircraft
              </th>

              <th className="p-3">
                Departure
              </th>

              <th className="p-3">
                Arrival
              </th>

              <th className="p-3">
                Days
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

            {filteredSchedules.map(
              (schedule) => (

                <tr
                  key={
                    schedule.scheduleId
                  }
                  className="border-b"
                >

                  <td className="p-4">
                    {schedule.flightNumber}
                  </td>

                  <td className="p-4">
                    {schedule.sourceAirportCode}
                    {" → "}
                    {
                      schedule.destinationAirportCode
                    }
                  </td>

                  <td className="p-4">
                    {schedule.aircraftCode}
                  </td>

                  <td className="p-4">
                    {
                      schedule.departureTime
                    }
                  </td>

                  <td className="p-4">
                    {
                      schedule.arrivalTime
                    }
                  </td>

                  <td className="p-4">
                    {
                      schedule.operatingDays
                    }
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        schedule.active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {schedule.active
                        ? "Active"
                        : "Inactive"}
                    </span>

                  </td>

                  <td className="p-4 flex gap-2">

                    <button
                      onClick={() =>
                        handleEdit(
                          schedule
                        )
                      }
                      className="bg-blue-600 text-white px-3 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          schedule.scheduleId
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