import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getProfile, uploadProfileImage } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBirthdayCake,
  FaVenusMars,
  FaCalendarAlt,
  FaEdit,
  FaPlaneDeparture,
} from "react-icons/fa";

function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userId = localStorage.getItem("userId");

        const response = await getProfile(userId);

        setUser(response.data);
      } catch (error) {
        console.error("Profile Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />

        <div
          className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-[#FCFAFF]
          "
        >
          <div className="text-center">
            <div
              className="
                w-16
                h-16
                border-4
                border-[#B39DDB]
                border-t-[#7E57C2]
                rounded-full
                animate-spin
                mx-auto
              "
            />

            <p className="mt-4 text-xl font-semibold text-[#7E57C2]">
              Loading Profile...
            </p>
          </div>
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Navbar />

        <div
          className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-[#FCFAFF]
          "
        >
          <h1 className="text-2xl font-bold text-red-500">Profile Not Found</h1>
        </div>
      </>
    );
  }
  const handleImageUpload = async (e) => {
    try {
      const file = e.target.files[0];

      if (!file) return;

      const response = await uploadProfileImage(user.userId || user.id, file);

      const updatedUser = {
        ...user,
        profileImage: response.data,
      };

      setUser(updatedUser);

      localStorage.setItem("user", JSON.stringify(updatedUser));

      toast.success("Profile photo uploaded successfully");
    } catch (error) {
      console.error(error);

      toast.error("Failed to upload photo");
    }
  };
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#FCFAFF] py-10 px-4">
        <div className="max-w-6xl mx-auto">
          {/* HERO SECTION */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[36px]
              bg-gradient-to-r
              from-[#7E57C2]
              via-[#6C4BC4]
              to-[#5E35B1]
              text-white
              p-10
              shadow-2xl
              mb-8
            "
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

            <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#D4AF37]/20 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-6">
                <div
  className="
    w-24
    h-24
    rounded-full
    overflow-hidden
    bg-white/20
    flex
    items-center
    justify-center
    backdrop-blur-md
  "
>
  {user?.profileImage ? (
    <img
      src={`http://localhost:8081${user.profileImage}`}
      alt="Profile"
      className="w-full h-full object-cover"
    />
  ) : (

                    <FaUser size={40} />
                  )}
                </div>

                <div>
                  <h1 className="text-4xl font-bold">
                    {user.firstname} {user.lastname}
                  </h1>

                  <p className="text-white/80 mt-2">Premium SkyWay Member</p>

                  <div className="flex gap-2 mt-4">
                    <span
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-white/20
                        text-sm
                      "
                    >
                      Frequent Traveler
                    </span>

                    <span
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-[#D4AF37]
                        text-[#2D2D44]
                        text-sm
                        font-semibold
                      "
                    >
                      Gold Member
                    </span>
                    <div className="mt-5">
                      <label
                        className="
      inline-flex
      items-center
      px-5
      py-3
      bg-white
      text-[#7E57C2]
      rounded-xl
      cursor-pointer
      font-semibold
      hover:scale-105
      transition
    "
                      >
                        Upload Profile Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => navigate("/edit-profile")}
                className="
    flex
    items-center
    gap-2
    bg-white
    text-[#7E57C2]
    px-6
    py-3
    rounded-2xl
    font-semibold
    hover:scale-105
    transition
  "
              >
                <FaEdit />
                Edit Profile
              </button>
            </div>
          </div>

          {/* QUICK STATS */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div
              className="
                bg-white
                border
                border-[#E9E5F5]
                rounded-3xl
                p-6
                shadow-sm
              "
            >
              <FaPlaneDeparture className="text-[#7E57C2]" size={28} />

              <p className="text-[#6B7280] mt-3">Membership</p>

              <h3 className="text-2xl font-bold text-[#2D2D44]">Gold</h3>
            </div>

            <div
              className="
                bg-white
                border
                border-[#E9E5F5]
                rounded-3xl
                p-6
                shadow-sm
              "
            >
              <FaCalendarAlt className="text-[#D4AF37]" size={28} />

              <p className="text-[#6B7280] mt-3">Account Status</p>

              <h3 className="text-2xl font-bold text-green-600">Active</h3>
            </div>

            <div
              className="
                bg-white
                border
                border-[#E9E5F5]
                rounded-3xl
                p-6
                shadow-sm
              "
            >
              <FaUser className="text-[#7E57C2]" size={28} />

              <p className="text-[#6B7280] mt-3">SkyWay ID</p>

              <h3 className="text-2xl font-bold text-[#2D2D44]">
                #{user.userId || user.id}
              </h3>
            </div>
          </div>

          {/* PERSONAL INFO */}

          <div
            className="
              bg-white
              border
              border-[#E9E5F5]
              rounded-[32px]
              shadow-sm
              p-8
            "
          >
            <h2 className="text-3xl font-bold text-[#2D2D44] mb-8">
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <InfoCard
                icon={<FaUser />}
                label="First Name"
                value={user.firstname}
              />

              <InfoCard
                icon={<FaUser />}
                label="Last Name"
                value={user.lastname}
              />

              <InfoCard
                icon={<FaEnvelope />}
                label="Email Address"
                value={user.email}
              />

              <InfoCard
                icon={<FaPhone />}
                label="Phone Number"
                value={user.phone}
              />

              <InfoCard
                icon={<FaBirthdayCake />}
                label="Age"
                value={user.age}
              />

              <InfoCard
                icon={<FaVenusMars />}
                label="Gender"
                value={user.gender}
              />

              {user.created_at && (
                <InfoCard
                  icon={<FaCalendarAlt />}
                  label="Joined On"
                  value={new Date(user.created_at).toLocaleDateString()}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div
      className="
        bg-[#F8F4FF]
        border
        border-[#E9E5F5]
        rounded-2xl
        p-5
        flex
        items-start
        gap-4
        hover:shadow-md
        transition
      "
    >
      <div className="text-[#7E57C2] text-xl mt-1">{icon}</div>

      <div>
        <p className="text-[#6B7280] text-sm">{label}</p>

        <p className="font-semibold text-[#2D2D44] mt-1">{value}</p>
      </div>
    </div>
  );
}

export default Profile;
