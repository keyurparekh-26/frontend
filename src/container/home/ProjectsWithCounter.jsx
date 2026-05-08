import { useEffect, useState } from "react";
import AnimatedCounterSection from "./AnimatedCounterSection";

const projects = [
    {
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/project/project-4.jpg",
    title: "Battery Replacement",
  },
    
  {
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/project/project-1.jpg",
    title: "Engine Diagnostics",
  },
  {
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/project/project-2.jpg",
    title: "Car Inspection",
  },
  {
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/project/project-3.jpg",
    title: "Tire Installation",
  },
  {
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/project/project-4.jpg",
    title: "Battery Replacement",
  },
];



export default function ProjectsWithCounter() {
  return (
    <section className=" overflow-hidden  -mb-20 ">
      {/* ================= PROJECT IMAGES ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
  {projects.map((item, i) => {
    const isCarInspection = item.title === "Car Inspection";
    const isTireInstallation = item.title === "Tire Installation";

    return (
      <div
        key={i}
        className={`
          relative overflow-hidden
          ${i === 0 ? "-ml-[140px]" : ""}
          ${i === projects.length - 1 ? "-mr-[140px]" : ""}

          ${
            // 📱 Mobile: sirf Car Inspection
            isCarInspection
              ? "block"
              : "hidden sm:hidden"
          }

          ${
            // 📱 Tablet (md): Car Inspection + Tire Installation
            isCarInspection || isTireInstallation
              ? "md:block"
              : "md:hidden"
          }

          ${
            // 🖥 Desktop: sab show
            "lg:block"
          }
        `}
      >
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-[340px] object-cover"
        />

        {/* RED HOVER BOX */}
        <div className="absolute inset-0 h-50 w-40 ml-20  flex items-center bg-red-600 justify-center mt-30
          opacity-0 hover:opacity-100 transition duration-300 ">
          <h3 className="text-white text-xl font-bold   ">
            {item.title}
          </h3>
        </div>
      </div>
    );
  })}
</div>

      
    </section>
  );
}
