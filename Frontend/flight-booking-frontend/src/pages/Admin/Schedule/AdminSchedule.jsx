import { useEffect, useMemo, useState } from "react";

import {
  getAllSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} from "../../../api/scheduleApi";
import { toast } from "sonner";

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
if (
formData.departureTime >=
formData.arrivalTime
) {
toast.error(
"Arrival time must be later than departure time"

);

return;

}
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


const weekDays = [
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
  "SUN",
];

const handleDaySelection = (day) => {
  const selectedDays = formData.operatingDays
    ? formData.operatingDays.split(",")
    : [];

  const updatedDays =
    selectedDays.includes(day)
      ? selectedDays.filter(
          (d) => d !== day
        )
      : [...selectedDays, day];

  setFormData((prev) => ({
    ...prev,
    operatingDays:
      updatedDays.join(","),
  }));
};
  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="mb-8">
  <h1
    className="
      text-5xl
      font-bold
      bg-gradient-to-r
      from-[#7E57C2]
      to-[#5E35B1]
      bg-clip-text
      text-transparent
    "
  >
    Schedule Management
  </h1>

  <p className="text-[#6B7280] mt-2">
    Manage flight schedules, routes and aircraft assignments
  </p>
</div>

<div
  className="
    mb-8
    rounded-[32px]
    p-8
    bg-gradient-to-r
    from-[#7E57C2]
    via-[#6C4BC4]
    to-[#5E35B1]
    text-white
    shadow-xl
  "
>
  <h2 className="text-3xl font-bold">
    Flight Operations Center
  </h2>

  <p className="mt-2 text-white/80">
    Create, update and monitor schedule operations across the SkyWay network.
  </p>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

  <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">
    <p className="text-[#6B7280]">
      Total Schedules
    </p>

    <h2 className="text-4xl font-bold text-[#7E57C2] mt-2">
      {schedules.length}
    </h2>
  </div>

  <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">
    <p className="text-[#6B7280]">
      Active
    </p>

    <h2 className="text-4xl font-bold text-green-600 mt-2">
      {
        schedules.filter(
          schedule => schedule.active
        ).length
      }
    </h2>
  </div>

  <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">
    <p className="text-[#6B7280]">
      Inactive
    </p>

    <h2 className="text-4xl font-bold text-red-600 mt-2">
      {
        schedules.filter(
          schedule => !schedule.active
        ).length
      }
    </h2>
  </div>

  <div className="bg-white border border-[#E9E5F5] rounded-3xl p-6 shadow-sm">
    <p className="text-[#6B7280]">
      Routes
    </p>

    <h2 className="text-4xl font-bold text-[#D4AF37] mt-2">
      {routes.length}
    </h2>
  </div>

</div>

      <div className="bg-white rounded-3xl shadow p-6 mb-6">

        <h2
  className="
    text-2xl
    font-bold
    text-[#7E57C2]
    mb-4
  "
>

          {editingId
            ? "Update Schedule"
            : "Create Schedule"}

        </h2>

        {editingId && (
  <div
    className="
      mb-5
      p-4
      rounded-2xl
      bg-yellow-100
      text-yellow-800
      font-medium
    "
  >
    ✏️ You are currently editing an existing schedule.
  </div>
)}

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
            className="
w-full
p-4
rounded-2xl
border
border-[#E9E5F5]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
"
          />

          <select
            name="routeId"
            value={formData.routeId}
            onChange={handleChange}
            required
            className="
w-full
p-4
rounded-2xl
border
border-[#E9E5F5]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
"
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
            className="
w-full
p-4
rounded-2xl
border
border-[#E9E5F5]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
"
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
            className="
w-full
p-4
rounded-2xl
border
border-[#E9E5F5]
focus:outline-none
focus:ring-2
focus:ring-[#B39DDB]
"
          />

          <div className="md:col-span-2">
  <label className="block mb-3 font-semibold text-[#2D2D44]">
    Operating Days
  </label>

  <div className="flex flex-wrap gap-3">
    {weekDays.map((day) => {
      const selected =
        formData.operatingDays
          ?.split(",")
          .includes(day);

      return (
        <button
          key={day}
          type="button"
          onClick={() =>
            handleDaySelection(day)
          }
          className={`
            px-4
            py-2
            rounded-full
            font-medium
            transition-all
            duration-200
            ${
              selected
                ? "bg-[#7E57C2] text-white"
                : "bg-gray-100 text-gray-700"
            }
          `}
        >
          {day}
        </button>
      );
    })}
  </div>
</div>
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

      <div className="bg-white
border
border-[#E9E5F5]
rounded-3xl
shadow-sm
p-8
mb-8">

        <input
          type="text"
          placeholder="Search Flight Number..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
w-full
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

      <div className="bg-white rounded-3xl shadow p-6 overflow-x-auto">

        <table className="w-full">

          <thead>
  <tr
    className="
      bg-gradient-to-r
      from-[#F7F3FF]
      to-[#FFF8E7]
    "
  >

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
                  className="
border-b
border-[#F0ECF8]
hover:bg-[#FAF8FF]
transition-all
duration-200
"
                >

                  <td className="p-4 font-semibold text-[#7E57C2]">
  {schedule.flightNumber}
</td>

                  <td className="p-4">
  <span className="font-medium">
    {schedule.sourceAirportCode}
  </span>

  <span className="mx-2 text-gray-400">
    →
  </span>

  <span className="font-medium">
    {schedule.destinationAirportCode}
  </span>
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
                      className="
px-4
py-2
rounded-xl
text-white
bg-gradient-to-r
from-[#7E57C2]
to-[#5E35B1]
"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          schedule.scheduleId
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