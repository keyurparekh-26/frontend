const teamMembers = [
  {
    name: "Wilton Pennington",
    role: "Supervisor",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/team/team-1.jpg",
  },
  {
    name: "Zachary Stanley",
    role: "Mechanic",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/team/team-2.jpg",
  },
  {
    name: "Reynaldo Bauer",
    role: "Engine Expert",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/team/team-3.jpg",
  },
  {
    name: "Larry Strickland",
    role: "Manager",
    img: "https://torado.envytheme.com/car-repair-auto-services/default/assets/img/team/team-4.jpg",
  },
];

export default function TeamSection() {
  return (
    <section className="py-24 bg-white">
      {/* ================= HEADER ================= */}
      <div className="text-center mb-16 px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-red-500"></span>
          <p className="text-red-500 font-semibold">Meet Our Team</p>
        </div>

        <h2 className="text-4xl font-extrabold leading-tight">
          Meet The Professional <br /> Team Member
        </h2>
      </div>

      {/* ================= TEAM GRID ================= */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {teamMembers.map((member, i) => (
          <div key={i} className="text-center">
            {/* Image */}
            <div className="overflow-hidden rounded-xl mb-6">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-[300px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Name */}
            <h3 className="text-xl font-bold mb-1">
              {member.name}
            </h3>

            {/* Role */}
            <p className="text-gray-500">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
