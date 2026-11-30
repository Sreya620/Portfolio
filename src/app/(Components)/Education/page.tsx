export default function Education() {

  const education = [
    {
      title: "Bachelor of Technology",
      place: "Computer Science and Engineering",
      description:
        "Completed B.Tech with a focus on computer science, programming and software development.",
      status: "Graduated",
    },
    {
      title: "Python Django Full Stack Training",
      place: "Zoople Technologies",
      description:
        "Completed professional training in Python, Django, HTML, CSS, JavaScript, Node.js and FastAPI.",
        status: "Completed",
     
    },
  ];

  return (
    <section
      id="education"
      className="bg-[#101F27] text-white py-24 px-8 scroll-mt-20"
    >

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-[#FF7565] uppercase tracking-widest mb-3">
            My Background
          </p>

          <h2 className="text-4xl font-bold">
            Education & <span className="text-[#FF7565]">Training</span>
          </h2>

        </div>

        <div className="border-l-2 border-[#FF7565] ml-3 space-y-12">

          {education.map((item, index) => (

            <div key={index} className="relative pl-10">

              {/* Timeline Circle */}

              <div className="absolute -left-[9px] top-1 w-4 h-4 bg-[#FF7565] rounded-full border-4 border-[#101F27]">
              </div>

              <div className="bg-[#263740] border border-gray-700 p-7 rounded-xl hover:border-[#FF7565] transition">

                <span className="text-[#FF7565] text-sm font-medium">
                  {item.status}
                </span>

                <h3 className="text-2xl font-semibold mt-3 mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-300 mb-4">
                  {item.place}
                </p>

                <p className="text-gray-400 leading-7">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}