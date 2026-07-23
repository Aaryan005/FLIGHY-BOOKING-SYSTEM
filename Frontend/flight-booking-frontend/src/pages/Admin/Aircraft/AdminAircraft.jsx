import { useEffect, useState } from "react";
import {
  getAllAircraft,
  createAircraft,
  updateAircraft,
  deleteAircraft,
} from "../../../api/aircraftApi";

import AircraftForm from "../../../components/AircraftFormModal";

const initialForm = {
  aircraftCode: "",
  model: "",
  firstClassSeats: 0,
  businessSeats: 0,
  premiumEconomySeats: 0,
  economySeats: 0,
  seatLayout: "",
  active: true,
};

export default function AdminAircraft() {
  const [aircraftList, setAircraftList] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialForm);

 

useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await getAllAircraft();
      setAircraftList(data);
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

    const totalSeats =
      Number(formData.firstClassSeats || 0) +
      Number(formData.businessSeats || 0) +
      Number(formData.premiumEconomySeats || 0) +
      Number(formData.economySeats || 0);

    const payload = {
      ...formData,
      totalSeats,
    };

    try {
      if (editingId) {
        await updateAircraft(editingId, payload);
      } else {
        await createAircraft(payload);
      }

     const data = await getAllAircraft();
setAircraftList(data);

resetForm();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (aircraft) => {
    setEditingId(aircraft.aircraftId);

    setFormData({
      aircraftCode: aircraft.aircraftCode,
      model: aircraft.model,
      firstClassSeats: aircraft.firstClassSeats,
      businessSeats: aircraft.businessSeats,
      premiumEconomySeats:
        aircraft.premiumEconomySeats,
      economySeats: aircraft.economySeats,
      seatLayout: aircraft.seatLayout,
      active: aircraft.active,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Delete Aircraft?")) return;

  try {
    await deleteAircraft(id);

    const data = await getAllAircraft();
    setAircraftList(data);
  } catch (error) {
    console.error(error);
  }
};

  const filteredAircraft = aircraftList.filter(
    (aircraft) =>
      aircraft.aircraftCode
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      aircraft.model
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  const activeFleet =
    aircraftList.filter(
      (a) => a.active
    ).length;

  const totalFleetSeats =
    aircraftList.reduce(
      (sum, aircraft) =>
        sum + aircraft.totalSeats,
      0
    );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-purple-900">
          Aircraft Fleet Management
        </h1>

        <p className="text-gray-500">
          Manage airline fleet configurations
        </p>
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        <div className="bg-white rounded-3xl shadow p-6">
          <p>Total Aircraft</p>
          <h2 className="text-3xl font-bold text-purple-700">
            {aircraftList.length}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-6">
          <p>Active Fleet</p>
          <h2 className="text-3xl font-bold text-green-600">
            {activeFleet}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-6">
          <p>Total Fleet Seats</p>
          <h2 className="text-3xl font-bold text-amber-600">
            {totalFleetSeats}
          </h2>
        </div>
      </div>

      <AircraftForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editingId={editingId}
        resetForm={resetForm}
      />

      <div className="bg-white rounded-3xl shadow p-6">
        <input
          type="text"
          placeholder="Search Aircraft..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border rounded-xl p-3 mb-4"
        />

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-purple-100">
              <tr>
                <th className="p-3">Aircraft</th>
                <th className="p-3">Cabin Mix</th>
                <th className="p-3">Seats</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAircraft.map((aircraft) => (
                <tr
                  key={aircraft.aircraftId}
                  className="border-b"
                >
                  <td className="p-4">
                    <div>
                      <p className="font-semibold">
                        {aircraft.aircraftCode}
                      </p>

                      <p className="text-sm text-gray-500">
                        {aircraft.model}
                      </p>
                    </div>
                  </td>

                  <td className="p-4">
                    F:{aircraft.firstClassSeats}
                    {" | "}
                    B:{aircraft.businessSeats}
                    {" | "}
                    P:{aircraft.premiumEconomySeats}
                    {" | "}
                    E:{aircraft.economySeats}
                  </td>

                  <td className="p-4">
                    {aircraft.totalSeats}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        aircraft.active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {aircraft.active
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </td>

                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() =>
                        handleEdit(aircraft)
                      }
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          aircraft.aircraftId
                        )
                      }
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}