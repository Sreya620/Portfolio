
const projects = [
  {
    number: "01",
    title: "Doctor Appointment Booking System",
    category: "Full Stack Web Application",

    description:
      "A web-based doctor appointment booking application developed to simplify the process of finding doctors and scheduling medical appointments. It provides users with a convenient platform to browse available doctors, explore their details and book appointments online.",

    features: [
      "Browse and view available doctors",
      "View doctor profiles and information",
      "Schedule doctor appointments online",
      "Manage appointment details",
      "Store and retrieve appointment information",
    ],

    contribution:
      "Developed frontend pages and backend functionality using Python and Django. Worked with Django models, views, URL routing and database operations to manage user information and appointment bookings. Contributed to building an organized and user-friendly application.",

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "SQL",
    ],
  },

  {
    number: "02",
    title: "Villa Visit Scheduling Application",
    category: "Full Stack Web Application",

    description:
      "A web application designed to simplify property exploration and villa visit scheduling. It allows users to browse available villa properties, explore property details and schedule visits according to their preferred dates.",

    features: [
      "Browse available villa properties",
      "View detailed property information",
      "Explore villa details and images",
      "Schedule villa visit dates",
      "Manage visitor booking information",
    ],

    contribution:
      "Developed frontend components and backend functionality using Python and Django. Worked with Django models, views, URL routing and database operations to handle property information and visit scheduling. Contributed to developing a smooth and user-friendly experience.",

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "SQL",
    ],
  },

  
  
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#101F27] px-6 md:px-16 py-24 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#FF7565] font-semibold uppercase tracking-widest">
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white mt-3">
            My Projects
          </h2>

          <div className="w-20 h-1 bg-[#FF7565] mx-auto mt-5 rounded-full" />

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto leading-7">
            Here are some of the projects I have worked on,
            showcasing my knowledge of frontend development,
            backend development and database integration.
          </p>
        </div>

        {/* Project Cards */}
        <div className="space-y-10">
          {projects.map((project) => (
            <div
              key={project.number}
              className="bg-[#263740] rounded-2xl shadow-lg
              border border-gray-700 overflow-hidden
              hover:shadow-2xl transition duration-300"
            >
              <div className="p-7 md:p-10">

                {/* Project Header */}
                <div className="flex flex-col sm:flex-row
                  sm:items-center sm:justify-between gap-4 mb-6">

                  <div>
                    <p className="text-[#FF7565] font-semibold text-sm">
                      PROJECT {project.number}
                    </p>

                    <h3 className="text-2xl md:text-3xl
                      font-bold text-white mt-2">
                      {project.title}
                    </h3>

                    <p className="text-[#FF7565] text-sm mt-2">
                      {project.category}
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-xl
                    bg-[#FF7565]/15 text-[#FF7565]
                    flex items-center justify-center
                    text-2xl font-bold shrink-0">
                    {project.number}
                  </div>
                </div>

                {/* Project Overview */}
                <div className="mb-7">
                  <h4 className="text-lg font-bold text-white mb-3">
                    Project Overview
                  </h4>

                  <p className="text-gray-300 leading-8">
                    {project.description}
                  </p>
                </div>

                {/* Features and Contribution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                  {/* Features */}
                  <div>
                    <h4 className="text-lg font-bold text-white mb-4">
                      Key Features
                    </h4>

                    <ul className="space-y-3">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <span className="text-[#FF7565] font-bold">
                            ✓
                          </span>

                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contribution */}
                  <div>
                    <h4 className="text-lg font-bold text-white mb-4">
                      My Contribution
                    </h4>

                    <p className="text-gray-300 leading-8">
                      {project.contribution}
                    </p>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-8 pt-6 border-t border-gray-600">
                  <h4 className="text-lg font-bold text-white mb-4">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-[#101F27] text-[#FF7565]
                        px-4 py-2 rounded-lg text-sm font-medium
                        border border-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
