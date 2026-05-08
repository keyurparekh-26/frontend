import Detailing from "../../assets/Detailing.jpg";
import Detailing2 from "../../assets/Detailing2.jpg";
import { NavLink } from "react-router-dom";




export default function About() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-8xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-15 items-center">

          {/* LEFT IMAGE SECTION */}
<div className="grid lg:grid-cols-2 gap-5 lg:ml-20">

  <img
    src={Detailing}
    alt="About 1"
    className="w-full h-[580px] object-cover rounded-2xl shadow-lg"
  />

  <img
    src={Detailing2}
    alt="About 2"
    className="w-full lg:mt-33 h-[450px] object-cover rounded-2xl shadow-lg"
  />

</div>

          {/* RIGHT CONTENT */}
          <div>
            {/* ABOUT TAG */}
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-red-500"></span>
              <p className="text-red-500 font-semibold uppercase tracking-wide">
                About Us
              </p>
            </div>

            {/* HEADING */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-snug mb-6">
Your Trusted Partner For
Professional Car Washing & Detailing           </h2>

            {/* DESCRIPTION */}
            <p className="text-gray-600 mb-6">
              We provide professional car washing and detailing services designed to keep your vehicle spotless and protected. Our skilled team uses advanced cleaning techniques and premium products to deliver a showroom-quality finish every time.
            </p>

            {/* FEATURES */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                "Quick & Efficient Service",
                "Online Booking Available ",
                "Premium Cleaning Products ",
                "Interior & Exterior Detailing",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-gray-800 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* TESTIMONIAL */}
            <div className="bg-gray-50 p-6 rounded-xl mb-8">
              <p className="text-gray-600 italic mb-4">
"Our mission is to deliver unmatched cleanliness and shine that makes your car look brand new."
              </p>
              <p className="font-semibold text-gray-900">
— Car Wash Experts              </p>
            </div>

            {/* BUTTON */}
            <NavLink to="/about"
           className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition">
              Read More
            </NavLink>
          </div>

        </div>
      </div>
    </section>
  );
}
