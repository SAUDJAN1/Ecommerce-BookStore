import React, { useEffect, useState } from "react";
import SideBar from "../Components/Profile/sideBar";
import { Outlet } from "react-router-dom";
import Loader from "../Components/Loader/Loader";
import axios from "axios";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("User not logged in");
          return;
        }

        const res = await axios.get(
          "http://localhost:4000/api/v1/get-user-information",
          {
            headers: {
              Authorization: `Bearer ${token}`, // ✅ Must include Bearer
              "Content-Type": "application/json",
            },
          }
        );

        console.log("Profile response:", res.data); // debug
        setProfile(res.data.user); // ✅ Fix here
      } catch (error) {
        console.error(
          "Error fetching profile:",
          error.response?.data || error.message
        );
      }
    };

    fetchProfile();
  }, []);

  if (!profile) {
    return (
      <div className="h-screen w-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 px-2 md:px-12 flex flex-col md:flex-row h-auto py-8 gap-4 text-white">
      <div className="w-full md:w-1/6">
        <SideBar data={profile} favorite={true} />
      </div>
      <div className="w-full md:h-5/6">
        <Outlet />
      </div>
    </div>
  );
};

export default Profile;
