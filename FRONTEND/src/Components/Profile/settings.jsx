import React, { useState, useEffect } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";

const Settings = () => {
  const [value, setValue] = useState({ address: "" });
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/v1/get-user-information",
          { headers }
        );
        const user = res.data.user;
        setProfileData(user);
        setValue({ address: user.address || "" });
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value: inputValue } = e.target;
    setValue((prev) => ({ ...prev, [name]: inputValue }));
  };

  const submitAddress = async () => {
    try {
      const res = await axios.put(
        "http://localhost:4000/api/v1/update-address",
        value,
        { headers }
      );
      alert(res.data.msg);
    } catch (err) {
      console.error("Error updating address:", err);
      alert("Failed to update address");
    }
  };

  if (loading)
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-900 z-50">
        <Loader />
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-start p-4 md:p-10">
      <div className="w-full max-w-4xl bg-gray-800 rounded-3xl shadow-lg p-6 md:p-10 flex flex-col gap-8">
        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-yellow-400 text-center md:text-left">
          Account Settings
        </h1>

        {/* Profile Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-gray-400 font-medium mb-2">Username</label>
            <p className="p-3 bg-gray-700 rounded-lg font-semibold">{profileData?.username}</p>
          </div>
          <div className="flex flex-col">
            <label className="text-gray-400 font-medium mb-2">Email</label>
            <p className="p-3 bg-gray-700 rounded-lg font-semibold">{profileData?.email}</p>
          </div>
        </div>

        {/* Address Input */}
        <div className="flex flex-col">
          <label className="text-gray-400 font-medium mb-2">Address</label>
          <textarea
            name="address"
            rows="5"
            placeholder="Enter your address"
            value={value.address}
            onChange={handleChange}
            className="p-4 rounded-lg bg-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </div>

        {/* Update Button */}
        <div className="flex justify-end">
          <button
            onClick={submitAddress}
            className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-500 transition-all duration-300"
          >
            Update Address
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
