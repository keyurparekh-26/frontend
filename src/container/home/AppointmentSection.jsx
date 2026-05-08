import React, { useState } from "react";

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
          <div className="lg:w-screen">
            <div className="relative -mr-10 bg-[#f9f9f9] lg:pl-35 py-15 p-10 shadow-sm">

              <div className="flex items-center gap-3 mb-4 relative">
                <span className="w-8 h-[2px] bg-red-500"></span>
                <p className="text-red-500 font-semibold">
                  Schedule A Service
                </p>
              </div>

              <h2 className="text-4xl font-extrabold mb-10 leading-tight">
                Schedule An Online <br /> Appointment
              </h2>

              {/* FORM */}
              <form className="space-y-6 relative" onSubmit={handleSubmit}>

                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                  />

                </div>

                <input
                  type="text"
                  name="reason"
                  placeholder="Appointment Reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                />

                <input
                  type="text"
                  name="vehicle_info"
                  placeholder="Vehicle Information"
                  value={formData.vehicle_info}
                  onChange={handleChange}
                  className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <input
                    type="date"
                    name="appointment_date"
                    value={formData.appointment_date}
                    onChange={handleChange}
                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                  />

                  <input
                    type="time"
                    name="appointment_time"
                    value={formData.appointment_time}
                    onChange={handleChange}
                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-red-500"
                  />

                </div>

                <button
                  type="submit"
                  className="bg-red-600 text-white px-8 py-3 font-semibold hover:bg-black transition"
                >
                  Book An Appointment
                </button>

              </form>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:w-1/2">
            <div className="relative h-[620px] w-170 lg:mt-10 bg-black overflow-hidden flex items-end">

              <div
                className="absolute inset-0 bg-no-repeat bg-right-bottom bg-contain"
                style={{
                  backgroundImage:
                    "url('https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-1.jpg')",
                }}
              />

              <div className="relative z-10 p-12 text-white max-w-md">

                <h2 className="text-[96px] flex items-center font-extrabold leading-none text-white/50">
                  30%
                  <span className="text-red-500 font-bold text-2xl">
                    Off
                  </span>
                </h2>

                <p className="mt-6 text-4xl font-bold">
                  Back on a set of 4 <br /> select tires
                </p>

                <button className="mt-8 bg-gray-800 text-red-600 px-6 py-3 hover:bg-red-600 transition hover:text-white">
                  Get Details
                </button>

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