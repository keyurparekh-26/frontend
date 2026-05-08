const blogs = [
  {
    id: 1,
    category: "Leadership",
    date: "19 August 2025",
    title: "Flex, Now A Default Offering For Tier A Developers",
    image:
      "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/blog/blog-1.jpg",
    big: true,
  },
  {
    id: 2,
    category: "Consultation",
    date: "22 August 2025",
    title: "Preventative Maintenance More Important Vehicles",
    image:
      "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/blog/blog-2.jpg",
  },
  {
    id: 3,
    category: "Franchising",
    date: "25 August 2025",
    title: "How To Keep Your Car Brand New As Like As First Day",
    image:
      "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/blog/blog-3.jpg",
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="mb-12">
        <span className="text-red-500 font-semibold flex items-center gap-2">
          <span className="w-8 h-[2px] bg-red-500"></span>
          Recent Blog Post
        </span>
        <h2 className="text-4xl font-bold mt-4">
          Auto Care Tips And <br /> Advice
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Big Card */}
        <div className="lg:col-span-1">
          <div className="group overflow-hidden rounded-xl">
            <img
              src={blogs[0].image}
              alt=""
              className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-500"
            />
          </div>
          <p className="text-red-500 mt-5 text-sm">
            {blogs[0].category} · {blogs[0].date}
          </p>
          <h3 className="text-xl font-bold mt-2 leading-snug">
            {blogs[0].title}
          </h3>
        </div>

        {/* Right Cards */}
        <div className="lg:col-span-2 flex items-end">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
    {blogs.slice(1).map((blog) => (
      <div key={blog.id}>
        <div className="group overflow-hidden rounded-xl">
          <img
            src={blog.image}
            alt=""
            className="w-full h-[250px] object-cover group-hover:scale-105 transition duration-500"
          />
        </div>
        <p className="text-red-500 mt-4 text-sm">
          {blog.category} · {blog.date}
        </p>
        <h3 className="text-lg font-bold mt-2 leading-snug">
          {blog.title}
        </h3>
      </div>
    ))}
  </div>
</div>

      </div>
    </section>
  );
}
