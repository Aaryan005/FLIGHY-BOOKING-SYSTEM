import { useEffect, useState } from "react";
import { toast } from "sonner";
import { 
    FaTrash,
    FaEdit,

} from "react-icons/fa";
import {
  createPricing,
  getAllPricing,
  updatePricing,
  deletePricing,
} from "../../../api/servicePricingApi";

function AdminServicePricing() {
  const [services, setServices] =
    useState([]);

  const [formData, setFormData] =
    useState({
      serviceCode: "",
      serviceName: "",
      description: "",
      price: "",
      active: true,
    });

    const [showEditModal, setShowEditModal] =
  useState(false);

const [editingService, setEditingService] =
  useState(null);

 useEffect(() => {
  const fetchServices = async () => {
    try {
      const response =
        await getAllPricing();

      setServices(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  fetchServices();
}, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await createPricing({
      ...formData,
      price: Number(
        formData.price
      ),
      active: true,
    });

    const response =
      await getAllPricing();

    setServices(
      response.data || []
    );

    setFormData({
      serviceCode: "",
      serviceName: "",
      description: "",
      price: "",
      active: true,
    });

   toast.success(
  "Service added successfully"
);
  } catch (error) {
    console.error(error);

     toast.error(
  error.response?.data?.message ||
  "Failed to add service"
);
  }
};


const handleDelete = async (id) => {
 const confirmed = window.confirm(
  "Delete this service permanently?"
);

  if (!confirmed) return;

  try {
    await deletePricing(id);

    setServices(
      services.filter(
        (service) => service.id !== id
      )
    );

   toast.success(
  "Service deleted successfully"
);
    
  } catch (error) {
    console.error(error);
  
    toast.error(
  error.response?.data?.message ||
  "Failed to delete service"
);
  }
};

const handleEdit = (service) => {
  setEditingService({
    ...service,
  });

  setShowEditModal(true);
};

const handleEditChange = (e) => {
  setEditingService({
    ...editingService,
    [e.target.name]: e.target.value,
  });
};

const handleUpdate = async () => {
  try {
    await updatePricing(
      editingService.id,
      {
        ...editingService,
        price: Number(
          editingService.price
        ),
      }
    );

    const response =
      await getAllPricing();

    setServices(
      response.data || []
    );

    setShowEditModal(false);

    setEditingService(null);

   toast.success(
  "Service updated successfully"
);
  } catch (error) {
    console.error(error);

  
     toast.error(
  error.response?.data?.message ||
  
      "Failed to update service"
);

  }
};


  return (
    <>

      <div className="min-h-screen bg-[#FCFAFF]">

        <div
          className="
            bg-gradient-to-r
            from-[#7E57C2]
            via-[#6C4BC4]
            to-[#5E35B1]
            text-white
            py-12
          "
        >
          <div className="max-w-7xl mx-auto px-6">

            <h1 className="text-4xl font-bold">
              Service Pricing Management
            </h1>

            <p className="mt-2 text-white/80">
              Manage meals, baggage,
              priority boarding and
              insurance pricing.
            </p>

          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">

          <div className="grid lg:grid-cols-3 gap-6">

            {/* FORM */}

            <div
              className="
                bg-white
                rounded-3xl
                p-6
                shadow-sm
              "
            >
              <h2 className="text-2xl font-bold mb-6">
  Add Service
</h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <select
                  name="serviceCode"
                  value={
                    formData.serviceCode
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    p-3
                    border
                    rounded-xl
                  "
                  required
                >
                  <option value="">
                    Select Service
                  </option>

                  <option value="VEG_MEAL">
                    Veg Meal
                  </option>

                  <option value="NON_VEG_MEAL">
                    Non Veg Meal
                  </option>

                  <option value="JAIN_MEAL">
                    Jain Meal
                  </option>

                  <option value="DIET">
                    Diet Meal
                  </option>

                  <option value="PREMIUM_MEAL">
                    Premium Meal
                  </option>

                  <option value="EXTRA_BAGGAGE_PER_KG">
                    Extra Baggage Per KG
                  </option>

                  <option value="PRIORITY_BOARDING">
                    Priority Boarding
                  </option>

                  <option value="TRAVEL_INSURANCE">
                    Travel Insurance
                  </option>
                </select>

                <input
                  type="text"
                  name="serviceName"
                  placeholder="Service Name"
                  value={
                    formData.serviceName
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    p-3
                    border
                    rounded-xl
                  "
                  required
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  value={
                    formData.description
                  }
                  onChange={
                    handleChange
                  }
                  rows="3"
                  className="
                    w-full
                    p-3
                    border
                    rounded-xl
                  "
                  required
                />

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={
                    formData.price
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    p-3
                    border
                    rounded-xl
                  "
                  required
                />

                <button
                  type="submit"
                  className="
                    w-full
                    bg-[#7E57C2]
                    hover:bg-[#6942B6]
                    text-white
                    py-3
                    rounded-xl
                    font-semibold
                    transition
                  "
                >
                  Add Service
                </button>

              </form>

            </div>

            {/* LIST */}

            <div className="lg:col-span-2">

              <div
                className="
                  bg-white
                  rounded-3xl
                  p-6
                  shadow-sm
                "
              >
                <h2 className="text-2xl font-bold mb-6">
                  Service Pricing List
                </h2>

                {services.length === 0 ? (
                  <div className="text-center py-10 text-gray-500">
                    No Services Found
                  </div>
                ) : (
                  <div className="space-y-4">

                    {services.map(
                      (service) => (
                        <div
                          key={service.id}
                          className="
                            border
                            rounded-2xl
                            p-5
                            flex
                            justify-between
                            items-center
                          "
                        >
                          <div>

                            <h3 className="font-bold text-lg">
                              {
                                service.serviceName
                              }
                            </h3>

                            <p className="text-gray-500 text-sm">
                              {
                                service.description
                              }
                            </p>

                            <p className="mt-2 text-xs text-[#7E57C2] font-semibold">
                              {
                                service.serviceCode
                              }
                            </p>

                          </div>

                          <div className="text-right">

  <div
    className="
      text-2xl
      font-bold
      text-[#7E57C2]
      mb-2
    "
  >
    ₹{service.price}
  </div>

  <div
    className={
      service.active
        ? "text-green-600 text-sm mb-3"
        : "text-red-600 text-sm mb-3"
    }
  >
    {service.active
      ? "Active"
      : "Inactive"}
  </div>

<div className="flex justify-end gap-2">

  <button
    onClick={() =>
      handleEdit(service)
    }
    className="
      p-2
      rounded-full
      text-blue-500
      hover:bg-blue-50
    "
  >
    <FaEdit size={16} />
  </button>

  <button
    onClick={() =>
      handleDelete(service.id)
    }
    className="
      p-2
      rounded-full
      text-red-500
      hover:bg-red-50
    "
  >
    <FaTrash size={16} />
  </button>

</div>

</div>

                        </div>
                      )
                    )}

                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

      {showEditModal && (
  <div
    className="
      fixed
      inset-0
      bg-black/50
      flex
      items-center
      justify-center
      z-50
    "
  >
    <div
      className="
        bg-white
        rounded-3xl
        p-6
        w-full
        max-w-xl
      "
    >
      <h2 className="text-2xl font-bold mb-6">
        Edit Service
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          name="serviceName"
          value={
            editingService?.serviceName || ""
          }
          onChange={handleEditChange}
          className="
            w-full
            p-3
            border
            rounded-xl
          "
        />

        <textarea
          name="description"
          rows="3"
          value={
            editingService?.description || ""
          }
          onChange={handleEditChange}
          className="
            w-full
            p-3
            border
            rounded-xl
          "
        />

        <input
          type="number"
          name="price"
          value={
            editingService?.price || ""
          }
          onChange={handleEditChange}
          className="
            w-full
            p-3
            border
            rounded-xl
          "
        />

      </div>

      <div className="flex gap-3 mt-6">

        <button
          onClick={handleUpdate}
          className="
            flex-1
            bg-[#7E57C2]
            text-white
            py-3
            rounded-xl
            font-semibold
          "
        >
          Update Service
        </button>

        <button
          onClick={() => {
            setShowEditModal(false);
            setEditingService(null);
          }}
          className="
            flex-1
            bg-gray-200
            py-3
            rounded-xl
            font-semibold
          "
        >
          Cancel
        </button>

      </div>

    </div>
  </div>
)}
    </>
  );
}

export default AdminServicePricing;