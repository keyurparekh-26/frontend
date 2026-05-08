import React, { useState } from "react";
import { NavLink } from "react-router-dom";


export default function AppointmentSection() {

  const [formData, setFormData] = useState({
  type: "appointment",
  name: "",
  phone: "",
  email: "",
  reason: "",
  vehicle_info: "",
  appointment_date: "",
  appointment_time: "",
});

  // HANDLE CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await fetch(
        "https://script.google.com/macros/s/AKfycbyo8Awr0-9e-I3jxSoEnQb6CXJI66HH9jzqlliAEdNonvml28e1v9KkbTTzv-SHKBuu/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      alert("Appointment booked successfully");

      setFormData({
        name: "",
        phone: "",
        email: "",
        reason: "",
        vehicle_info: "",
        appointment_date: "",
        appointment_time: "",
      });

    } catch (error) {
      console.error(error);
      alert("Failed to book appointment");
    }
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-8xl relative">
        <div className="flex flex-col lg:flex-row">

          {/* LEFT */}
          <div className="lg:w-screen w-full flex justify-center">
  <div className="relative lg:-mr-10 bg-[#f9f9f9] lg:pl-35 py-10 sm:py-15 p-6 sm:p-10 shadow-sm w-full">

    <div className="flex items-center justify-center lg:justify-start gap-3 mb-4 relative">
      <span className="w-8 h-[2px] bg-red-500"></span>

      <p className="text-red-500 font-semibold">
        Schedule A Service
      </p>
    </div>

    <h2 className="text-3xl sm:text-4xl font-extrabold mb-10 leading-tight text-center lg:text-left">
      Schedule An Online <br /> Appointment
    </h2>

    {/* FORM */}
    <form
      className="space-y-6 relative max-w-3xl w-full mx-auto"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
        />

      </div>

      <input
        type="text"
        name="reason"
        placeholder="Appointment Reason"
        value={formData.reason}
        onChange={handleChange}
        className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
      />

      <input
        type="text"
        name="vehicle_info"
        placeholder="Vehicle Information"
        value={formData.vehicle_info}
        onChange={handleChange}
        className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

        <input
          type="date"
          name="appointment_date"
          value={formData.appointment_date}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
        />

        <input
          type="time"
          name="appointment_time"
          value={formData.appointment_time}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-red-500 text-sm sm:text-base"
        />

      </div>

      <button
        type="submit"
        className="bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:bg-black transition w-full sm:w-auto block mx-auto lg:mx-0"
      >
        Book An Appointment
      </button>

    </form>
  </div>
</div>

          {/* RIGHT */}
          <div className="lg:w-1/2 w-full">
  <div className="relative h-[500px] sm:h-[620px] w-full lg:w-170 lg:mt-10 bg-black overflow-hidden flex items-end">

    <div
      className="absolute inset-0 bg-no-repeat bg-center lg:bg-right-bottom bg-cover lg:bg-contain"
      style={{
        backgroundImage:
          "url('https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-1.jpg')",
      }}
    />

    <div className="relative z-10 p-6 sm:p-12 text-white max-w-md">

      <h2 className="text-[60px] sm:text-[96px] flex items-center font-extrabold leading-none text-white/50">
        30%
        <span className="text-red-500 font-bold text-xl sm:text-2xl ml-2">
          Off
        </span>
      </h2>

      <p className="mt-6 text-2xl sm:text-4xl font-bold">
        Back on a set of 4 <br /> select tires
      </p>

      <NavLink
  to="/services" className="mt-8 bg-gray-800 text-red-600 px-6 py-3 hover:bg-red-600 hover:text-white transition">
        Get Details
</NavLink>
    </div>

    <img
      src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-4.png"
      alt="shape"
      className="absolute top-0 right-0 w-full pointer-events-none"
    />

  </div>
</div>

        </div>
      </div>
    </section>
  );
}