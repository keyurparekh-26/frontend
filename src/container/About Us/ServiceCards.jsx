import { FaCar, FaThermometerHalf } from "react-icons/fa";
import { RiCarWashingLine } from "react-icons/ri";

const services = [
  {
    title: "All Kind Brand",
    icon: <FaCar />,
    desc: `There are many variations of passages of Lorem Ipsum available, but the majority suffered alteration in some form, by injected humour randomised words which don't look even slightly believable. If you are going`,
  },
  {
    title: "Brake Fluid Change",
    icon: <FaThermometerHalf />,
    desc: `There are many variations of passages of Lorem Ipsum available, but the majority suffered alteration in some form, by injected humour randomised words which don't look even slightly believable. If you are going`,
  },
  {
    title: "Maintenance",
    icon: <RiCarWashingLine />,
    desc: `There are many variations of passages of Lorem Ipsum available, but the majority suffered alteration in some form, by injected humour randomised words which don't look even slightly believable. If you are going`,
  },
];

export default function ServiceCards() {
  return (
    <section className="py-24 bg-white ">
      <div className="max-w-7xl mx-auto px-6">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, i) => (
            <div
              key={i}
              className="bg-[#f7f7f7] p-10 rounded-sm hover:shadow-lg transition hover:bg-red-600 hover:text-white"
            >
              {/* ICON */}
              <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-white flex items-center justify-center text-red-500 text-2xl mb-6">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-bold mb-4">
                {item.title}
              </h3></div>

              {/* DESCRIPTION */}
              <p className="leading-relaxed text-[15px] font-semibold ">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
