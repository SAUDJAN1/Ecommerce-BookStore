import React, { useState } from "react";
import BookIcon from "../../assets/Images/BookIcon.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  const [navMobile, setNavMobile] = useState(false);

  // ✅ Role-based links (BEST PRACTICE)
  const allLinks = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/all-books" },
    { title: "Cart", link: "/cart", roles: ["user"] }, // ✅ ONLY USER
    { title: "Profile", link: "/profile", roles: ["user"] },
    { title: "Admin Profile", link: "/profile", roles: ["admin"] },
  ];

  // ✅ Filter links by auth + role
  const links = allLinks.filter((link) => {
    if (!link.roles) return true; // public links
    return isLoggedIn && link.roles.includes(role);
  });

  return (
    <>
      <nav className="z-50 relative bg-zinc-800 text-white px-8 py-2 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img className="h-10 me-4" src={BookIcon} alt="logo" />
          <h1 className="text-2xl font-semibold">BookHeaven</h1>
        </Link>

        {/* ================= Desktop Menu ================= */}
        <div className="hidden md:flex items-center gap-4">
          {links.map((item, i) => (
            <Link
              to={item.link}
              key={i}
              className={
                item.roles
                  ? "px-4 py-2 text-base font-semibold bg-blue-500 rounded hover:bg-white hover:text-black transition-all duration-300"
                  : "hover:text-blue-500 transition-all duration-300"
              }
            >
              {item.title}
            </Link>
          ))}

          {!isLoggedIn && (
            <>
              <Link
                to="/signin"
                className="px-4 py-2 text-base font-semibold border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                SignIn
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 text-base font-semibold bg-blue-500 rounded hover:bg-white hover:text-black transition-all duration-300"
              >
                SignUp
              </Link>
            </>
          )}
        </div>

        {/* ================= Mobile Button ================= */}
        <button
          className="text-3xl md:hidden hover:text-zinc-400 transition-all duration-300"
          onClick={() => setNavMobile(!navMobile)}
        >
          <GiHamburgerMenu />
        </button>
      </nav>

      {/* ================= Mobile Menu ================= */}
      {navMobile && (
        <div className="bg-zinc-800 h-screen fixed top-0 left-0 w-full z-40 flex flex-col items-center justify-center">
          {links.map((item, i) => (
            <Link
              to={item.link}
              key={i}
              onClick={() => setNavMobile(false)}
              className="text-3xl mb-6 font-semibold hover:text-blue-500 transition-all duration-300"
            >
              {item.title}
            </Link>
          ))}

          {!isLoggedIn && (
            <>
              <Link
                to="/signin"
                onClick={() => setNavMobile(false)}
                className="px-8 py-2 mb-4 text-3xl font-semibold border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                SignIn
              </Link>
              <Link
                to="/signup"
                onClick={() => setNavMobile(false)}
                className="px-8 py-2 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-black transition-all duration-300"
              >
                SignUp
              </Link>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Navbar;
