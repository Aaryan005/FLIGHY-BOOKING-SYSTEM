import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import {
  getProfile,
  updateProfile,
} from "../api/authApi";

function EditProfile() {
  const navigate = useNavigate();

  const [message, setMessage] =
    useState("");

//   const [formData, setFormData] =
//     useState({
//       firstname: "",
//       lastname: "",
//       email: "",
//       phone: "",
//       age: "",
//       gender: "",
//     });

//   useEffect(() => {
//     loadProfile();
//   }, []);


const [formData, setFormData] =
  useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
  });

useEffect(() => {
  const loadProfile = async () => {
    try {
      const userId =
        localStorage.getItem("userId");

      const response =
        await getProfile(userId);

      setFormData({
        firstname:
          response.data.firstname || "",
        lastname:
          response.data.lastname || "",
        email:
          response.data.email || "",
        phone:
          response.data.phone || "",
        age:
          response.data.age || "",
        gender:
          response.data.gender || "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  loadProfile();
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
      const userId =
        localStorage.getItem("userId");

      await updateProfile(
        userId,
        formData
      );

      setMessage(
        "Profile Updated Successfully ✅"
      );

      setTimeout(() => {
        navigate("/profile");
      }, 1000);

    } catch (error) {
      console.error(error);

      setMessage(
        "Failed To Update Profile ❌"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF] py-10 px-4">

        <div className="max-w-4xl mx-auto">

          <div
            className="
              bg-white
              border
              border-[#E9E5F5]
              rounded-[32px]
              p-8
              shadow-sm
            "
          >

            <h1 className="text-4xl font-bold text-[#2D2D44] mb-8">
              Edit Profile
            </h1>

            {message && (
              <div
                className={`
                  mb-6
                  p-4
                  rounded-2xl
                  ${
                    message.includes(
                      "Successfully"
                    )
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }
                `}
              >
                {message}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  name="firstname"
                  value={
                    formData.firstname
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="First Name"
                  className="
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                  "
                />

                <input
                  type="text"
                  name="lastname"
                  value={
                    formData.lastname
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Last Name"
                  className="
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                  "
                />

              </div>

              <input
                type="email"
                value={formData.email}
                disabled
                className="
                  w-full
                  p-4
                  rounded-2xl
                  bg-gray-100
                  border
                  border-[#E9E5F5]
                "
              />

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="
                  w-full
                  p-4
                  rounded-2xl
                  border
                  border-[#E9E5F5]
                "
              />

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={
                    handleChange
                  }
                  placeholder="Age"
                  className="
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                  "
                />

                <select
                  name="gender"
                  value={
                    formData.gender
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    p-4
                    rounded-2xl
                    border
                    border-[#E9E5F5]
                  "
                >
                  <option value="">
                    Select Gender
                  </option>

                  <option value="MALE">
                    Male
                  </option>

                  <option value="FEMALE">
                    Female
                  </option>
                </select>

              </div>

              <div className="flex gap-4">

                <button
                  type="submit"
                  className="
                    flex-1
                    py-4
                    rounded-2xl
                    bg-[#7E57C2]
                    text-white
                    font-semibold
                    hover:bg-[#5E35B1]
                  "
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/profile")
                  }
                  className="
                    px-8
                    py-4
                    rounded-2xl
                    border
                    border-[#D4AF37]
                    text-[#D4AF37]
                    font-semibold
                  "
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>
    </>
  );
}

export default EditProfile;