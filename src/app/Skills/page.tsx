export default function Skills() {

  const skills = [
    { name: "Python", category: "Programming" },
    { name: "Django", category: "Backend" },
    { name: "HTML", category: "Frontend" },
    { name: "CSS", category: "Frontend" },
    { name: "JavaScript", category: "Frontend" },
    { name: "React.js", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "Bootstrap", category: "Styling" },
    { name: "Node.js", category: "Backend" },
    { name: "FastAPI", category: "Backend" },
    { name: "Database Basics", category: "Database" },
  ];

  return (
    <section
      id="skills"
      className="bg-[#101F27] text-white py-24 px-8 scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-[#FF7565] uppercase tracking-widest mb-3">
            What I Know
          </p>

          <h2 className="text-4xl font-bold">
            My <span className="text-[#FF7565]">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Technologies and tools I work with
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (

            <div
              key={index}
              className="bg-[#263740] border border-gray-700 p-7 rounded-lg text-center hover:border-[#FF7565] hover:-translate-y-2 transition duration-300"
            >

              <h3 className="text-xl font-semibold text-white mb-2">
                {skill.name}
              </h3>

              <p className="text-[#FF7565] text-sm">
                {skill.category}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}