import React, { useState } from "react";

export default function ContactForm() {

  const [formData, setFormData] = useState({
    type: "contact",
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const logos = [
    "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-8.png",
    "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-9.png",
    "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-3.png",
    "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-11.png",
    "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-8.png",
  ];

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

      alert("Message sent successfully");

      setFormData({
        type: "contact",
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error(error);
      alert("Failed to send message");
    }
  };

  return (
    <section className="relative py-24 overflow-hidden bg-white">
      <div className="max-w-8xl mx-auto relative">

        {/* FLEX LAYOUT */}
        <div className="flex flex-col lg:flex-row">

          {/* LEFT : CONTACT FORM */}
          <div className="lg:w-screen">
            <div className="relative -mr-10 bg-[#f9f9f9] lg:pl-32 p-10 shadow-sm">

              {/* Header */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-[2px] bg-red-600"></span>
                  <p className="text-red-600 font-semibold">Contact Us</p>
                </div>

                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                  Contact Us In Any Situation
                </h2>
              </div>

              {/* FORM */}
              <form
                className="space-y-6 max-w-3xl"
                onSubmit={handleSubmit}
              >

                {/* Name */}
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-red-600"
                />

                {/* Phone & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-red-600"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-red-600"
                  />

                </div>

                {/* Subject */}
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-red-600"
                />

                {/* Message */}
                <textarea
                  rows="6"
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border border-gray-200 px-5 py-4 outline-none resize-none focus:border-red-600"
                ></textarea>

                {/* Button */}
                <button
                  type="submit"
                  className="bg-red-600 text-white px-10 py-4 font-semibold hover:bg-black transition"
                >
                  Send Message
                </button>

              </form>
            </div>
          </div>

          {/* RIGHT : IMAGE */}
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
                  <span className="text-red-500 font-bold text-2xl ml-2">
                    Off
                  </span>
                </h2>

                <p className="mt-6 text-4xl font-bold">
                  Back on a set of 4 <br /> select tires
                </p>

                <button className="mt-8 bg-gray-800 text-red-600 px-6 py-3 hover:bg-red-600 hover:text-white transition">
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

      {/* BRAND LOGO SECTION */}
      <section className="py-25 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 items-center">

            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex justify-center opacity-50 hover:opacity-100 transition"
              >
                <img
                  src={logo}
                  alt="brand"
                  className="w-40 object-contain"
                />
              </div>
            ))}

          </div>
        </div>
      </section>
    </section>
  );
}