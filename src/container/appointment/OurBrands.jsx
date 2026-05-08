const brands = [
  {
    id: 1,
    name: "BMW",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-6.png",
  },
  {
    id: 2,
    name: "HYUNDAI",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-7.png",
  },
  {
    id: 3,
    name: "TOYOTA",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-8.png",
  },
  {
    id: 4,
    name: "VOLKSWAGEN",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/brands/brands-9.png",
  },
];

export default function OurBrands() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-3 text-red-600 font-semibold">
            <span className="w-10 h-[2px] bg-red-600"></span>
            Our Brands
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
            We Service The Most Makes <br /> And Models
          </h2>
        </div>

        {/* BRAND CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="
                bg-[#f9f9f9] 
                border border-gray-200 
                rounded-xl 
                p-2 
                text-center
                transition
                duration-300
                hover:border-red-500
              "
            >
              {/* IMAGE */}
              <div className="rounded-lg overflow-hidden bg-gray-100 mb-5">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="w-full h-44 object-contain"
                />
              </div>

              {/* NAME */}
              <h3 className="text-xl font-bold tracking-wide">
                {brand.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
