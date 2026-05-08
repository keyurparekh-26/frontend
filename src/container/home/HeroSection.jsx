import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";
import banner from "../../assets/banner.jpg";


export default function HeroSection() {
  return (
    <section className="relative bg-[#0b0b0b] overflow-hidden ">
      {" "}
      {/* pt-32 => navbar ke niche proper margin */}{" "}
      <div className=" ">
        {" "}
        <div className="grid lg:grid-cols-2 items-center gap-10 min-h-[calc(100vh-128px)] ">
          {" "}
          {/* ================= LEFT CONTENT (ANIMATED) ================= */}{" "}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 px-2 pt-20 lg:pt-0"
          >
            {" "}
            <p className="text-red-600 uppercase tracking-wide mb-4 lg:ml-8">
              {" "}
              We Deliver Premium Car Care{" "}
            </p>{" "}
            <h1 className="text-white text-4xl md:text-5xl xl:text-7xl font-extrabold leading-tight lg:ml-8">
              {" "}
              We Offer Complete
              <br /> Car Washing &
              <br />{" "}
              <span className="inline-block bg-zinc-900 px-4 py-2 rounded mt-2">
                {" "}
                 Detailing {" "}
              </span>{" "}
            </h1>{" "}
            {/* CAR SHAPE (PARTIALLY VISIBLE) */}{" "}
            <img
              src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-1.png"
              alt="Car Shape"
              className="absolute -bottom-28 -left-20 w-[360px] opacity-25 pointer-events-none hidden lg:block"
            />{" "}
          </motion.div>{" "}
          {/* ================= RIGHT IMAGE (NO ANIMATION) ================= */}{" "}
          <div className="relative">
            {" "}
            <img
              src={banner}
              alt="Mechanic"
              className="w-full h-screen object-cover"
            />{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* ================= CENTER ICON (SLIDES WITH LEFT CONTENT) ================= */}{" "}
      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="absolute left-1/2 top-[65%] -translate-x-1/2 hidden lg:block"
      >
        {" "}
        <div className="relative w-28 h-28 flex items-center justify-center">
          {" "}
          {/* 🔄 ROTATING BORDER / PNG ONLY */}{" "}
          <motion.img
            src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/hero/hero-2.png"
            alt="Rotating Services"
            className="absolute w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          />{" "}
          {/* 🔴 STATIC CENTER ARROW */}{" "}
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white z-10">
            {" "}
            ↓{" "}
          </div>{" "}
        </div>{" "}
      </motion.div>{" "}
    </section>
  );
}
