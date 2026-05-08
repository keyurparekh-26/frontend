import { FaSearch, FaArrowRight } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function ServiceDetailPage() {
  const [animate, setAnimate] = useState(false);

  // 🔴 Progress animation on page load / refresh
  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 300);
    return () => clearTimeout(t);
  }, []);

  const progressData = [
    { title: "Quality Service", value: 75 },
    { title: "Experience Technitians", value: 85 },
    { title: "Quick Service Time", value: 90 },
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12">

          {/* ================= LEFT SIDEBAR ================= */}
          <aside className="space-y-10">

            {/* SEARCH */}
            <div className="flex">
              <input
                type="text"
                placeholder="Search Here"
                className="w-full border border-gray-200 px-5 py-4 rounded-l-lg focus:outline-none"
              />
              <button className="bg-red-600 px-5 rounded-r-lg text-white">
                <FaSearch />
              </button>
            </div>

            {/* ALL SERVICES */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-6">All Services</h3>
              <ul className="space-y-4">
                {[
                  "New Tires & Tire Repair",
                  "Brake Repair",
                  "Oil Change",
                  "Exhaust System Services",
                  "Lights & Accessories",
                  "Maintenance Package",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-gray-700 hover:text-red-600 cursor-pointer transition"
                  >
                    <FaArrowRight className="text-sm" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative w-full max-w-md">

      {/* IMAGE */}
      <img
        src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/page-title/page-title-2.jpg"
        alt="Offer"
        className="w-full h-[520px] object-cover rounded-xl"
      />

      {/* TRIANGLE RED SHAPE */}
      <div
        className="
          absolute
          bottom-0
          left-0
          w-full
          h-[45%]
          bg-red-600
          rounded-b-xl
          triangle-offer
          p-8
          flex
          flex-col
          justify-end
        "
      >
        <h2 className="text-4xl font-extrabold text-white mb-2">
          15% Off
        </h2>

        <p className="text-white text-lg font-semibold mb-4">
          All Repair Services
        </p>

        <button className="text-white underline font-medium w-fit">
          Learn More
        </button>
      </div>

    </div>
          </aside>

          {/* ================= RIGHT CONTENT ================= */}
          <div className="space-y-16">

            {/* SERVICE OVERVIEW */}
            <div>
              <h2 className="text-3xl font-extrabold mb-4">
                Service overview
              </h2>
              <p className="text-gray-600 leading-relaxed">
                It is a long established fact that a reader will be distracted by
                the readable content of a page when looking at its layout point
                of using Lorem Ipsum is that it has a more-or-less normal
                distribution of letters.
              </p>
            </div>

            {/* COMMON PROBLEM */}
            <div>
              <h2 className="text-3xl font-extrabold mb-4">
                The Common Problem
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                It is a long established fact that a reader will be distracted
                by the readable content of a page.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <ul className="list-disc list-inside space-y-3 text-gray-700">
                  <li>Visual inspection of related components</li>
                  <li>System analysis</li>
                  <li>Research of Technical Service Bulletins</li>
                  <li>Pin Point testing</li>
                  <li>Component diagnosis</li>
                  <li>Restore performance of fuel system</li>
                </ul>

                <img
                  src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-4.jpg"
                  alt="service"
                  className="rounded-xl w-full object-cover"
                />
              </div>
            </div>

            {/* ================= SERVICE BENEFITS ================= */}
            <div>
              <h2 className="text-3xl font-extrabold mb-4">
                Service Benefits
              </h2>

              <p className="text-gray-600 leading-relaxed mb-10">
                Long established fact that a reader will be distracted by the
                readable content of a page when looking at its of using Lorem
                Ipsum is that it has a more-or-less normal distribution.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
                {[
                  { num: "01", title: "Low Cost" },
                  { num: "02", title: "Available 24 Hours" },
                  { num: "03", title: "Skilled Mechanic" },
                ].map((item) => (
                  <div key={item.num}>
                    <span className="text-6xl font-extrabold text-gray-100 block mb-2">
                      {item.num}
                    </span>
                    <h4 className="text-xl font-bold mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      All the Lorem Ipsum generators on the Internet repeat predefined.
                    </p>
                  </div>
                ))}
              </div>

              {/* ================= PROGRESS BARS ================= */}
              <div className="space-y-8">
                {progressData.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 font-semibold">
                      <span>{item.title}</span>
                      <span>{item.value}%</span>
                    </div>

                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-600 rounded-full transition-all duration-[1200ms] ease-out"
                        style={{
                          width: animate ? `${item.value}%` : "0%",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
