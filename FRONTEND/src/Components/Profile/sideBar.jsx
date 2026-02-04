import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { CiLogin } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../../store/auth";

const SideBar = ({ data }) => {
  const role = useSelector((state) => state.auth.role);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(authActions.logout());
    dispatch(authActions.changeRole("user"));
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-zinc-800 p-4 rounded-xl flex flex-col h-full min-h-screen w-full lg:w-64">
      
      {/* Top: Avatar, Name, Email */}
      <div className="flex flex-col items-center lg:items-start">
        {data?.avatar ? (
          <img
            src={data.avatar} // ✅ Corrected property name
            alt="Profile"
            className="h-20 w-20 rounded-full object-cover border-2 border-yellow-400"
          />
        ) : (
          <div className="h-20 w-20 rounded-full bg-gray-500 flex items-center justify-center text-white font-bold text-lg">
            N/A
          </div>
        )}
        <p className="mt-3 text-xl text-zinc-50 font-semibold">
          {data?.username || "Username"}
        </p>
        <p className="mt-1 text-sm text-zinc-300 italic">
          {data?.email || "Email"}
        </p>
        <div className="w-full mt-4 h-[1px] bg-zinc-50 hidden lg:block"></div>
      </div>

      {/* Middle: Navigation Links */}
      <div className="flex flex-col w-full mt-6 gap-3 flex-grow">
        {role === "user" && (
          <>
            <Link
              to="/profile"
              className="text-zinc-100 font-semibold w-full py-2 text-center lg:text-left hover:bg-zinc-900 rounded transition-all duration-300 px-2"
            >
              Favorites
            </Link>
            <Link
              to="/profile/orderHistory"
              className="text-zinc-100 font-semibold w-full py-2 text-center lg:text-left hover:bg-zinc-900 rounded transition-all duration-300 px-2"
            >
              Order History
            </Link>
            <Link
              to="/profile/settings"
              className="text-zinc-100 font-semibold w-full py-2 text-center lg:text-left hover:bg-zinc-900 rounded transition-all duration-300 px-2"
            >
              Settings
            </Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link
              to="/profile"
              className="text-zinc-100 font-semibold w-full py-2 text-center lg:text-left hover:bg-zinc-900 rounded transition-all duration-300 px-2"
            >
              All Orders
            </Link>
            <Link
              to="/profile/add-book"
              className="text-zinc-100 font-semibold w-full py-2 text-center lg:text-left hover:bg-zinc-900 rounded transition-all duration-300 px-2"
            >
              Add Book
            </Link>
          </>
        )}
      </div>

      {/* Bottom: Logout Button */}
      <div className="mt-auto flex justify-center lg:justify-start">
        <button
          onClick={handleLogout}
          className="bg-zinc-900 w-3/4 lg:w-full text-white font-semibold flex items-center justify-center gap-2 py-2 rounded hover:bg-white hover:text-zinc-900 transition-all duration-300"
        >
          LogOut <CiLogin className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default SideBar;
