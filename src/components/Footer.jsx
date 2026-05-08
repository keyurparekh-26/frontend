import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      
      {/* BACKGROUND SHAPE */}
      <img
        src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-5.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover  pointer-events-none"
      />

      {/* TOP CONTENT */}
      <div className="relative max-w-8xl px-5 lg:px-30   py-20 grid grid-cols-1 lg:grid-cols-3 gap-14 items-center ">
        
        {/* LEFT */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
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
          <h3 className="text-2xl font-semibold mb-8">
            Subscribe For Latest <br /> Newsletter
          </h3>

          {/* FORM */}
          <div className="relative w-xl mx-auto ">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full bg-[#3a3a3a] text-white px-6 py-5 pr-44 rounded-lg outline-none"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 transition px-8 py-3 rounded-md font-semibold">
              Subscribe Now
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:text-right">
          <h3 className="text-xl font-semibold mb-6">Opining Hour</h3>
          <ul className="space-y-3 text-gray-300">
            <li>Mon - Thu: 8:00 AM - 6:00 PM</li>
            <li>Sat: 8:30 AM - 2:00 PM</li>
            <li>Fri: Closed</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <img src={logo} alt="Torado" className="h-8" />

          <p className="text-gray-400 text-sm text-center">
             <span className="text-red-500"></span> {" "}
            <span className="text-red-500"></span>
          </p>

          <div className="flex gap-6 text-gray-300">
            <a className="hover:text-red-500" href="#">About</a>
            <a className="hover:text-red-500" href="#">Team</a>
            <a className="hover:text-red-500" href="#">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
