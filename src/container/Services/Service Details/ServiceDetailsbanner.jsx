import { NavLink } from "react-router-dom";

export default function ServiceDetailsbanner() {
  return (
    <section
      className="relative h-[300px] md:h-[380px] lg:h-[420px] flex items-center justify-center"
      style={{
        backgroundImage:
          "url(https://torado.envytheme.com/car-repair-auto-services/default/assets/img/bg/bg-6.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/82" />

      {/* CONTENT */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
Service Details
        </h1>

        <p className="text-sm md:text-base font-medium">
          <NavLink to="/" className="text-red-600 hover:underline">
            Home
          </NavLink>
          <span className="text-white mx-2">-</span>
          <span className="text-white">Service Details
</span>
        </p>
      </div>
    </section>
  );
}
