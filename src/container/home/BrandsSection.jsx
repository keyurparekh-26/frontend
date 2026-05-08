const brands = [
  {
    name: "BMW",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-1.png",
  },
  {
    name: "Hyundai",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-2.png",
  },
  {
    name: "Toyota",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-3.png",
  },
  {
    name: "Volkswagen",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-4.png",
  },
  {
    name: "Mercedes",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-5.png",
  },
];

export default function BrandsSection() {
  return (
    <section className="py-24 bg-white relative">
      {/* ================= HEADER ================= */}
      <div className="text-center mb-16 px-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-red-500"></span>
          <p className="text-red-500 font-semibold">Our Brands</p>
        </div>

        <h2 className="text-4xl font-extrabold">
          We Service The Most Makes <br /> And Models
        </h2>
      </div>

      {/* ================= BRANDS ================= */}
      <div className="max-w-7xl mx-auto">
        {/* Desktop → grid | Mobile → horizontal scroll */}
        <div
          className="
            flex gap-6 px-4
            overflow-x-auto
            lg:grid lg:grid-cols-5 lg:gap-8 lg:overflow-visible
            scroll-smooth
            snap-x snap-mandatory
          "
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {brands.map((brand, i) => (
            <div
              key={i}
              className="
                flex-shrink-0
                w-[220px]
                lg:w-auto
                bg-[#f7f7f7]
                rounded-xl
                py-10
                text-center
                snap-center
                transition
                hover:shadow-lg
              "
            >
              {/* Circle */}
              <div className="w-36 h-36 mx-auto bg-white rounded-full flex items-center justify-center mb-6">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="max-w-[120px]"
                />
              </div>

              <h3 className="text-xl font-bold">{brand.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
