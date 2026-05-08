import { useState, useEffect } from "react";
import axios from "axios";
import { FaArrowLeft, FaArrowRight, FaCogs, FaCarSide } from "react-icons/fa";
import { GiGearStick, GiCarWheel } from "react-icons/gi";

/* ICON MAP (backend icon string → React icon) */
const iconMap = {
  FaCogs: <FaCogs />,
  GiGearStick: <GiGearStick />,
  FaCarSide: <FaCarSide />,
  GiCarWheel: <GiCarWheel />,
};

const GAP = 32;

export default function ServiceSlider() {
  const [services, setServices] = useState([]);
  const [index, setIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(300);
  const [visibleCards, setVisibleCards] = useState(4);

  /* 🔹 FETCH SERVICES API */
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/home/services");
        setServices(res.data.data); // { success, data }
      } catch (error) {
        console.error("Services API fetch error:", error);
      }
    };

    fetchServices();
  }, []);

  /* 🔹 Responsive Logic */
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setVisibleCards(1);
        setCardWidth(width - 40);
      } else if (width < 1024) {
        setVisibleCards(2);
        setCardWidth(280);
      } else {
        setVisibleCards(4);
        setCardWidth(300);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(services.length - visibleCards, 0);

  const next = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="bg-white py-24 w-full">
      <div className="max-w-7xl mx-auto relative">
        {/* HEADER */}
        <div className="flex items-center justify-center gap-3 mb-4 relative">
          <span className="w-8 h-[2px] bg-red-500"></span>
          <p className="text-red-500 text-xl font-semibold">
            Our Services
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <h1 className="text-5xl font-bold text-center">
            We Provide The Best Services <br /> In The Town
          </h1>
        </div>

        {/* SLIDER WRAPPER */}
        <div className="relative overflow-hidden">
          {/* LEFT BUTTON */}
          <button
            onClick={prev}
            className="
              absolute left-0 top-1/2 -translate-y-1/2 z-10
              w-12 h-12 rounded-full bg-gray-700 text-white
              flex items-center justify-center
              hover:bg-red-500 transition
            "
          >
            <FaArrowLeft />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={next}
            className="
              absolute right-0 top-1/2 -translate-y-1/2 z-10
              w-12 h-12 rounded-full bg-gray-700 text-white
              flex items-center justify-center
              hover:bg-red-500 transition
            "
          >
            <FaArrowRight />
          </button>

          {/* SLIDER */}
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${index * (cardWidth + GAP)}px)`,
              }}
            >
              {services.map((item) => (
                <div
                  key={item.id}
                  style={{ width: cardWidth }}
                  className="
                    bg-[#f7f7f7]
                    p-8
                    shadow-sm
                    hover:shadow-lg
                    hover:bg-red-500
                    hover:text-white
                    transition-all
                    duration-300
                    group
                    flex-shrink-0
                  "
                >
                  <div className="w-16 h-16 bg-white flex items-center justify-center text-red-500 text-2xl mb-8">
                    {iconMap[item.icon]}
                  </div>

                  <h3 className="text-xl font-bold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-[15px] leading-relaxed text-gray-600 group-hover:text-white/90">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
