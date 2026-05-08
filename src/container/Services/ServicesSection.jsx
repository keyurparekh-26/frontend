const services = [
  {
    id: 1,
    title: "Engine Repair",
    desc: "There are many variations of passages of Lorem Ipsum available but the majority have suffered",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-2.jpg",
  },
  {
    id: 2,
    title: "Radiator Repair",
    desc: "There are many variations of passages of Lorem Ipsum available but the majority have suffered",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-3.jpg",
  },
  {
    id: 3,
    title: "Transmission Repair",
    desc: "There are many variations of passages of Lorem Ipsum available but the majority have suffered",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-4.jpg",
  },
  {
    id: 4,
    title: "Tire Maintenance",
    desc: "There are many variations of passages of Lorem Ipsum available but the majority have suffered",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/services/services-5.jpg",
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-8xl px-5 lg:px-12 lg:ml-40 flex justify-center ">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-50 gap-y-32">

          {services.map((item) => (
            <div key={item.id} className="relative">

              {/* IMAGE */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full lg:w-100 object-cover "
              />

              {/* DESKTOP OVERLAY (70% OUTSIDE LEFT) */}
              <div
                className="
                  hidden sm:block
                  absolute
                  top-1/2 -translate-y-1/2
                  -left-[40%]
                  bg-white
                  p-2
                  w-[250px]
                  shadow-lg
                "
              >
                <h3 className="text-2xl font-bold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* MOBILE CONTENT (STACKED) */}
              <div className="lg:hidden mt-6 bg-white p-6 rounded-xl shadow">
                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
