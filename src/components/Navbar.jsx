import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";
import { LuPhone } from "react-icons/lu";
import { RiMessage2Line } from "react-icons/ri";
import { MdOutlineLocationOn } from "react-icons/md";
import { FaTwitter, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import logo from "../assets/logo.png";

const PlusIcon = () => (
  <span className="ml-1 text-lg font-light transition-transform duration-300 group-hover:rotate-45">+</span>
);

const navItems = [
  { label: "Home", to: "/", children: [] },
  {
    label: "Services", to: "/services",
    children: [
      
      { label: "Service Details", to: "/service-details" },
    ],
  },
  { label: "About Us", to: "/about", children: [] },
  
 
  { label: "Contact", to: "/contact", children: [] },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const toggleDropdown = (label) =>
    setOpenDropdown((prev) => (prev === label ? null : label));

  // Hero ke andar = transparent bg, white text
  // Hero ke bahar (scrolled) = black bg, white text
  const navBg = scrolled ? "bg-black shadow-lg" : "bg-transparent";
  const textColor = "text-white"; // dono state me white

  const navLinkClass = ({ isActive }) =>
    `pb-2 flex items-center gap-1 transition-colors duration-300 text-white hover:text-red-500 ${
      isActive ? "text-red-500 font-semibold" : ""
    }`;

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBg}`}>
        <div className="h-16 px-4 lg:px-12 flex items-center justify-between">

          {/* LOGO */}
          <img src={logo} alt="Logo" className="h-20 object-contain" />

          {/* ================= DESKTOP MENU ================= */}
          <ul className="hidden lg:flex gap-8 text-[16px]">
            {navItems.map((item) =>
              item.children.length === 0 ? (
                <li key={item.label}>
                  <NavLink to={item.to} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ) : (
                <li key={item.label} className="relative group">
                  <NavLink to={item.to} className={navLinkClass}>
                    {item.label} <PlusIcon />
                  </NavLink>
                  {/* DROPDOWN */}
                  <div className="absolute left-0 top-full w-56 shadow-xl opacity-0 invisible translate-y-4 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
                    <ul className="mt-3 py-2 text-sm bg-white border-t-2 border-red-600 rounded">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <NavLink
                            to={child.to}
                            className="block px-5 py-2 text-slate-700 hover:bg-red-50 hover:text-red-600 border-b border-zinc-100 last:border-0 transition-colors"
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            )}
          </ul>

          {/* ================= RIGHT ICONS ================= */}
          <div className="flex items-center gap-4">

            <NavLink to="/appointment">
              <button className="hidden lg:block bg-red-600 hover:bg-red-700 px-5 py-2 text-white rounded-md text-sm font-medium transition-colors cursor-pointer">
                Book Now
              </button>
            </NavLink>

            {/* HAMBURGER — Mobile only */}
            <button
              className="lg:hidden text-white text-2xl hover:text-red-500 transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <HiMenuAlt3 />
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE OVERLAY ================= */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ================= MOBILE DRAWER ================= */}
      <div
        className={`fixed top-0 left-0 h-full w-[82vw] max-w-[320px] bg-[#0f0f0f] z-50 flex flex-col
          transform transition-transform duration-300 lg:hidden
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <img src={logo} alt="Logo" className="h-9 object-contain" />
          <button
            onClick={() => setMenuOpen(false)}
            className="text-white text-2xl hover:text-red-500 transition-colors"
            aria-label="Close menu"
          >
            <HiX />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.children.length === 0 ? (
                  <NavLink
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg font-medium transition-colors hover:bg-red-600 hover:text-white ${
                        isActive ? "text-red-500" : "text-white"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-white font-medium hover:bg-white/10 transition-colors"
                    >
                      <span>{item.label}</span>
                      <span className={`text-xl leading-none transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-45 text-red-500" : ""
                      }`}>+</span>
                    </button>

                    {/* Accordion */}
                    <div className={`overflow-hidden transition-all duration-300 ${
                      openDropdown === item.label ? "max-h-[600px]" : "max-h-0"
                    }`}>
                      <ul className="ml-4 mt-1 border-l-2 border-red-600 pl-3 pb-2 space-y-0.5">
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <NavLink
                              to={child.to}
                              onClick={() => setMenuOpen(false)}
                              className={({ isActive }) =>
                                `block px-3 py-2 rounded text-sm transition-colors hover:text-red-400 ${
                                  isActive ? "text-red-400 font-semibold" : "text-zinc-400"
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Drawer Footer */}
        <div className="px-5 py-5 border-t border-white/10 space-y-5">
          <NavLink to="/appointment" onClick={() => setMenuOpen(false)}>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2  rounded-lg font-semibold transition-colors">
                Book Now
            </button>
          </NavLink>

          <div className="space-y-2 pt-4">
            <div className="flex items-center gap-3 text-zinc-400 text-sm">
              <LuPhone className="text-red-600 shrink-0 text-base" />
              <span>+990-123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400 text-sm">
              <RiMessage2Line className="text-red-600 shrink-0 text-base" />
              <span>hello@.com</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400 text-sm">
              <MdOutlineLocationOn className="text-red-600 shrink-0 text-base" />
              <span>413 North Las Vegas, NV 89032</span>
            </div>
          </div>

          <div className="flex gap-3">
            <FaTwitter className="bg-red-600 text-white text-[34px] p-2 rounded-full hover:bg-white hover:text-red-600 cursor-pointer transition-colors" />
            <FaInstagram className="bg-red-600 text-white text-[34px] p-2 rounded-full hover:bg-white hover:text-red-600 cursor-pointer transition-colors" />
            <FaFacebookF className="bg-red-600 text-white text-[34px] p-2 rounded-full hover:bg-white hover:text-red-600 cursor-pointer transition-colors" />
            <FaYoutube className="bg-red-600 text-white text-[34px] p-2 rounded-full hover:bg-white hover:text-red-600 cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </>
  );
}