export default function ServiceDetailHero() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* IMAGE WRAPPER */}
        <div className="relative py-20 overflow-visible">
          <img
            src="https://torado.envytheme.com/car-repair-auto-services/default/assets/img/page-title/page-title-1.jpg"
            alt="Service"
            className="w-full h-[520px] object-cover rounded-xl"
          />

          {/* FLOATING CONTENT BOX (20–30% OUTSIDE TOP) */}
          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
              -top-15
              bg-white
              w-[90%]
              md:w-[80%]
              lg:w-[70%]
              p-10
              rounded-xl
              shadow-xl
            "
          >
            <h1 className="text-3xl md:text-4xl font-extrabold mb-6">
              Our Auto Engine Servicing
            </h1>

            <p className="text-gray-600 leading-relaxed text-[15px]">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by injected
              humour, or randomised words which don't look even slightly believable.
              If you are going to use a passage of Lorem Ipsum, you need to be sure
              there isn't an embarrassing hidden in the middle of text. All the
              Lorem Ipsum generators on the Internet tend to repeat predefined chunk.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
