import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { MdLocalCarWash, MdOutlineWaterDrop } from "react-icons/md";
import { GiCarWheel } from "react-icons/gi";
import { BsStars } from "react-icons/bs";
import { TbCar } from "react-icons/tb";
import servicesBg from "../../assets/services.jpg";

const services = [
  {
    title: "Exterior Hand Wash",
    desc: "Complete hand wash with premium foam, soft microfiber mitts and spot-free rinse for a showroom-clean finish.",
    icon: <MdLocalCarWash />,
  },
  {
    title: "Interior Detailing",
    desc: "Deep vacuum, dashboard polish, leather conditioning and odor elimination for a fresh, spotless cabin.",
    icon: <BsStars />,
  },
  {
    title: "Paint Protection",
    desc: "High-grade ceramic coating and paint sealant that shields your car's paint from UV rays, dirt and water.",
    icon: <TbCar />,
  },
  {
    title: "Foam Pressure Wash",
    desc: "High-pressure foam cannon wash that lifts and removes stubborn dirt, mud and road grime safely.",
    icon: <MdOutlineWaterDrop />,
  },
  {
    title: "Tire & Rim Shine",
    desc: "Professional tire dressing and rim deep-clean that restores that factory-fresh glossy look.",
    icon: <GiCarWheel />,
  },
];

const GAP = 32;

export default function OurServices() {
  const [index, setIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(320);
  const [visibleCards, setVisibleCards] = useState(4);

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
  const next = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  return (
    <section className="relative bg-white py-24 overflow-hidden">

      {/* RIGHT SIDE — imported background image + black overlay, shape removed */}
      <div className="hidden lg:block absolute top-0 right-0 h-full w-[55%]">
        {/* Background Image */}
        <img
          src={servicesBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* HEADER */}
      <div className="relative z-30 max-w-7xl mx-auto px-5 mb-12 flex items-center justify-between">
        <div>
          <p className="text-red-600 uppercase tracking-widest text-sm font-semibold mb-1">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Our Detailing Services
          </h2>
        </div>

        <div className="flex gap-3">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full bg-gray-700 text-white flex items-center justify-center hover:bg-red-500 transition"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full bg-gray-700 text-white flex items-center justify-center hover:bg-red-500 transition"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* SLIDER */}
      <div className="relative z-30 overflow-hidden mx-2 lg:mx-30">
        <div
          className="flex gap-8 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${index * (cardWidth + GAP)}px)`,
          }}
        >
          {services.map((item, i) => (
            <div
              key={i}
              style={{ width: cardWidth }}
              className="bg-[#f7f7f7] p-10 rounded-none shadow-sm hover:shadow-lg hover:bg-red-500 hover:text-white transition-all duration-300 group flex-shrink-0"
            >
              <div className="w-16 h-16 bg-white flex items-center justify-center text-red-500 text-2xl mb-8 group-hover:text-red-600">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-4">{item.title}</h3>

              <p className="text-[15px] leading-relaxed text-gray-600 group-hover:text-white/90">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}