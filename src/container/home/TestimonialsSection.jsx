import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const logos = [
  "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-8.png",
  "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-9.png",
  "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-3.png",
  "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-11.png",
];

export default function TestimonialsSection() {
  const [direction, setDirection] = useState(null);

  const slide = (dir) => {
    setDirection(dir);
    setTimeout(() => setDirection(null), 400);
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* ================= LEFT IMAGE ================= */}
        <div className="relative min-h-[520px]">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://torado.envytheme.com/car-repair-auto-services/default/assets/img/bg/bg-2.jpg')",
            }}
          />

          {/* Black Overlay */}
          <div className="absolute inset-0 bg-black/80" />

          {/* Content */}
          <div className="relative z-10 p-12 text-white">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-red-500"></span>
              <p className="text-red-500 font-semibold">Customer Reviews</p>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight">
              100% Approved <br /> By Customers
            </h2>
          </div>

          {/* Brush Shape */}
          <img
            src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-3.png"
            alt="shape"
            className="absolute bottom-0 left-0 w-64"
          />
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="relative p-10 lg:p-16">

          {/* LOGOS */}
          <div className="mb-14">
            <p className="text-red-500 font-semibold mb-6">
              We Are Certified By
            </p>

            <div className="flex flex-wrap gap-8 items-center">
              {logos.map((logo, i) => (
                <img
                  key={i}
                  src={logo}
                  alt="logo"
                  className="h-10 opacity-40 hover:opacity-100 transition"
                />
              ))}
            </div>
          </div>

          {/* ================= SLIDER ================= */}
          <div className="relative h-[360px]">

            {/* CARD */}
            <div
              className={`
                absolute
                lg:left-[-140px] left-0
                top-10
                bg-gray-50
                p-10
                rounded-lg
                shadow-xl
                w-full
                max-w-[720px]
                z-30
                transition-transform duration-400
                ${
                  direction === "next"
                    ? "-translate-x-full"
                    : direction === "prev"
                    ? "translate-x-full"
                    : "translate-x-0"
                }
              `}
            >
              {/* Quote */}
              <span className="absolute top-6 right-6 text-red-500 text-[80px] opacity-30">
                “”
              </span>

              {/* User */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/testimonials/testimonials-5.jpg"
                  alt="user"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-lg">Sterling Solomon</h4>
                  <p className="text-sm text-gray-500">Manager</p>
                </div>
              </div>

              {/* Text */}
              <p className="text-gray-700 leading-relaxed">
                “There are many variations of passages of Lorem Ipsum available,
                but the randomised words which don't look even slightly
                believable. If you are going to use a passage of Lorem Ipsum, you
                need to be sure there isn't anything embarrassing hidden in the
                middle of text.”
              </p>
            </div>

            {/* BUTTONS (OUTSIDE RIGHT) */}
            <div className="absolute right-0 bottom-0 flex gap-4 z-40">
              <button
                onClick={() => slide("prev")}
                className="w-12 h-12 rounded-full bg-red-100 text-red-500
                flex items-center justify-center hover:bg-red-500 hover:text-white transition"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={() => slide("next")}
                className="w-12 h-12 rounded-full bg-red-100 text-red-500
                flex items-center justify-center hover:bg-red-500 hover:text-white transition"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
