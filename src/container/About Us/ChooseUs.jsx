import { FaCarCrash, FaTools } from "react-icons/fa";
import { MdOutlineAccessTime } from "react-icons/md";

export default function ChooseUs() {
  return (
    <section className="py-24 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ================= RIGHT CONTENT ================= */}
        <div>
          {/* Subtitle */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-red-500"></span>
            <p className="text-red-500 font-semibold uppercase tracking-wide">
              Why Choose Us
            </p>
          </div>

          {/* Title */}
          <h2 className="text-4xl font-extrabold leading-tight mb-6">
            We Offer a Complete Diagnostic <br /> for Your Car
          </h2>

          {/* Description */}
          <p className="text-gray-600 mb-10 max-w-xl">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal distribution
            of letters.
          </p>

          {/* Features */}
          <div className="flex">
          <div className="space-y-6">
            {/* Item 1 */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 bg-red-50 text-red-500 flex items-center justify-center text-2xl rounded-lg">
                <MdOutlineAccessTime />
              </div>
              <p className="font-semibold text-lg">
                We Have 24 Hours Emergency Hotline
              </p>
            </div>

            {/* Item 2 */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 bg-red-50 text-red-500 flex items-center justify-center text-2xl rounded-lg">
                <FaCarCrash />
              </div>
              <p className="font-semibold text-lg">
                Mobile Diagnostic Service At Home Or Office
              </p>
            </div>

            {/* Item 3 */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 bg-red-50 text-red-500 flex items-center justify-center text-2xl rounded-lg">
                <FaTools />
              </div>
              <p className="font-semibold text-lg">
                Manage Your Car Online 24/7
              </p>
            </div>
          </div>
          
        </div>
        <div className="hidden lg:flex justify-end items-end ml-10   ">
          <img src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/shape/shape-16.png"  className="w-80"/>
        </div>  
        </div>

        {/* ================= LEFT IMAGE (ONLY ONE) ================= */}
        <div className="flex justify-center lg:justify-start">
          <img
            src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/choose/choose-4.png"
            alt="Car Diagnostic"
            className="
              
            "
          />
        </div>

        
        
      </div>
      
      
    </section>
  );
}
