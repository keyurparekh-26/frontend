import { useEffect, useState } from "react";

const counters = [
  { value: 784, label: "Happy Clients" },
  { value: 914, label: "Vehicle Repaired" },
  { value: 20, label: "Years Of Experience" },
  { value: 94, label: "Awards Winning" },
];

export default function AnimatedCounterSection() {
  const [counts, setCounts] = useState(counters.map(() => 0));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);

    counters.forEach((counter, index) => {
      let start = 0;
      const end = counter.value;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);

        // 🔥 easeOutCubic (Torado style)
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * end);

        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = current;
          return updated;
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    });
  }, []);

  return (
    <section className="relative bg-black py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 text-center">

        {counters.map((item, i) => (
          <div
            key={i}
            className={`transition-all duration-700 ease-out
              ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"}
            `}
          >
            {/* BIG NUMBER */}
            <h3 className="text-[72px] font-extrabold text-white/20 leading-none mb-3">
              {counts[i]}
            </h3>

            {/* LABEL */}
            <p className="text-white font-semibold tracking-wide">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* LEFT BOTTOM SHAPE */}
      <img
        src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-2.png"
        alt="shape"
        className="absolute bottom-0 left-0 w-36 opacity-80"
      />
    </section>
  );
}
