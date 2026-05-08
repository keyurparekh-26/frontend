import {
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiClock,
} from "react-icons/fi";

const contactData = [
  {
    title: "Call Us:",
    icon: FiPhoneCall,
    lines: ["+(323) 750-1234", "+(323) 750-1235"],
  },
  {
    title: "Mail Us:",
    icon: FiMail,
    lines: ["hellocar@gmail.com", "toradocar@gmail.com"],
  },
  {
    title: "Visit Us:",
    icon: FiMapPin,
    lines: ["7011 Vermont Ave,", "Los Angeles, CA 90044"],
  },
  {
    title: "Opening Hours:",
    icon: FiClock,
    lines: ["Mon - Tu: 8:00 AM - 6:00 PM", "Sat: 8:30 AM - 2:00 PM"],
  },
];

export default function ContactInfo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {contactData.map((item, index) => (
            <div
              key={index}
              className="
                group
                bg-gray-50
                p-6
                rounded-lg
                relative
                overflow-hidden
                transition
                hover:shadow-lg
              "
            >
              {/* Left Red Border */}
              <span className="absolute left-0 top-0 h-full w-[4px] bg-red-600"></span>

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className="
                    w-14
                    h-14
                    flex
                    items-center
                    justify-center
                    bg-white
                    rounded-md
                    transition
                    group-hover:bg-red-600
                  "
                >
                  <item.icon
                    size={26}
                    className="text-gray-600 transition group-hover:text-white"
                  />
                </div>

                {/* Content */}
                <div>
                  <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                  {item.lines.map((line, i) => (
                    <p key={i} className="text-gray-600 text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
