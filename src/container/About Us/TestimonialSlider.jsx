import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  // only ONE card
  const testimonial = {
    text: `All the Lorem Ipsum generators on the Internet tend to repeat predefined
    chunks as necessary, making this the first true generator on the Internet.
    It uses a dictionary of over 200 Latin combined with a handful of model
    sentence structures, to generate Lorem Ipsum which looks reasonable.`,
    name: "Timmy Richmond",
    role: "Manager",
    rating: 5,
    reviews: "4.5 / 5 | 2167 Reviews",
  };

  // buttons (repeat same card)
  const nextSlide = () => setIndex(index + 1);
  const prevSlide = () => setIndex(index - 1);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-10">
      <div className="relative rounded-2xl  p-10">
        
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div >
            {/* QUOTE SHAPE */}
            <div className="flex gap-4 mb-6">
              <span className="w-6 h-14 bg-pink-100 skew-x-[-20deg]"></span>
              <span className="w-6 h-14 bg-pink-100 skew-x-[-20deg]"></span>
            </div>

            {/* STARS */}
            <div className="flex  gap-1 text-yellow-400 mb-2">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <p className="text-sm text-gray-500">
              {testimonial.reviews}
            </p>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              “{testimonial.text}”
            </p>

            <div className="flex items-center gap-3">
              <span className="w-10 h-[1px] bg-black"></span>
              <h4 className="text-xl font-semibold">
                {testimonial.name}
              </h4>
            </div>

            <p className="text-gray-500 mt-1">
              {testimonial.role}
            </p>
          </div>
        </div>

        {/* SLIDER BUTTONS */}
        <div className="absolute right-6 bottom-6 flex gap-3">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center hover:bg-pink-200 transition"
          >
            <HiChevronLeft className="text-pink-500" size={22} />
          </button>

          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center hover:bg-pink-200 transition"
          >
            <HiChevronRight className="text-pink-500" size={22} />
          </button>
        </div>

      </div>
    </div>
  );
}
