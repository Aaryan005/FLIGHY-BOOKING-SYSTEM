export default function AircraftForm({
  formData,
  handleChange,
  handleSubmit,
  editingId,
  resetForm,
}) {
  const totalSeats =
    Number(formData.firstClassSeats || 0) +
    Number(formData.businessSeats || 0) +
    Number(formData.premiumEconomySeats || 0) +
    Number(formData.economySeats || 0);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6">
        {editingId ? "Update Aircraft" : "Add New Aircraft"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            name="aircraftCode"
            value={formData.aircraftCode}
            onChange={handleChange}
            placeholder="Aircraft Code"
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            placeholder="Aircraft Model"
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            name="seatLayout"
            value={formData.seatLayout}
            onChange={handleChange}
            placeholder="Seat Layout (3-3)"
            className="border p-3 rounded-xl"
          />
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">First Class</h3>

            <input
              type="number"
              min="0"
              name="firstClassSeats"
              value={formData.firstClassSeats}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div className="bg-yellow-50 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Business</h3>

            <input
              type="number"
              min="0"
              name="businessSeats"
              value={formData.businessSeats}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div className="bg-purple-50 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Premium Economy</h3>

            <input
              type="number"
              min="0"
              name="premiumEconomySeats"
              value={formData.premiumEconomySeats}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div className="bg-green-50 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Economy</h3>

            <input
              type="number"
              min="0"
              name="economySeats"
              value={formData.economySeats}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>

        <div className="mt-6 bg-purple-100 rounded-2xl p-5">
          <p className="text-gray-600">Total Seats</p>

          <h2 className="text-4xl font-bold text-purple-800">
            {totalSeats}
          </h2>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <input
            type="checkbox"
            name="active"
            checked={formData.active}
            onChange={handleChange}
          />

          <label>Aircraft Active</label>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl"
          >
            {editingId ? "Update Aircraft" : "Save Aircraft"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-6 py-3 rounded-xl"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}