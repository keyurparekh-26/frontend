import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">

      {/* BACKGROUND SHAPE */}
      <img
        src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-5.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* TOP CONTENT */}
      <div className="relative max-w-7xl mx-auto px-5 lg:px-16 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">

        {/* LEFT */}
        <div>
          <h3 className="text-xl font-semibold mb-6">
            Contact Information
          </h3>

          <ul className="space-y-4 text-gray-300">
            <li className="flex items-center gap-3">
              <FiPhone className="text-red-500" />
              (800) 216 20252
            </li>

            <li className="flex items-center gap-3">
              <FiMail className="text-red-500" />
              hello@torado.com
            </li>

            <li className="flex items-start gap-3">
              <FiMapPin className="text-red-500 mt-1" />
              No.12, Ribbon Building, Wales, Australia
            </li>
          </ul>
        </div>

        {/* CENTER */}
        <div className="text-center">
          <img
            src={logo}
            alt="Logo"
            className="h-20 mx-auto mb-6 object-contain"
          />

          <p className="text-gray-300 leading-7 max-w-sm mx-auto">
            Professional car repair and auto servicing with trusted
            experts. We provide quality service for all vehicle types.
          </p>
        </div>

        {/* RIGHT */}
        <div className="lg:text-right">
          <h3 className="text-xl font-semibold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>
              <NavLink
                to="/"
                className="hover:text-red-500 transition"
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className="hover:text-red-500 transition"
              >
                About Us
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/services"
                className="hover:text-red-500 transition"
              >
                Services
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className="hover:text-red-500 transition"
              >
                Contact
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/appointment"
                className="hover:text-red-500 transition"
              >
                Appointment
              </NavLink>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-400 text-sm text-center">
            © 2026 All Rights Reserved
          </p>

          <div className="flex gap-6 text-gray-300">
            <NavLink
              to="/about"
              className="hover:text-red-500 transition"
            >
              About
            </NavLink>

            <NavLink
              to="/services"
              className="hover:text-red-500 transition"
            >
              Services
            </NavLink>

            <NavLink
              to="/contact"
              className="hover:text-red-500 transition"
            >
              Contact
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}