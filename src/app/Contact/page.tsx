export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#101F27] text-white py-24 px-8 scroll-mt-20"
    >

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-[#FF7565] uppercase tracking-widest mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold">
            Let's <span className="text-[#FF7565]">Connect</span>
          </h2>

          <p className="text-gray-400 mt-4">
            I'm open to opportunities and new connections.
            Feel free to reach out!
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}

          <div className="space-y-8">

            <div className="bg-[#263740] p-6 rounded-lg border border-gray-700">
              <p className="text-[#FF7565] mb-2">Email</p>
              <a
                href="mailto:sreyabiju3@gmail.com"
                className="text-gray-300 hover:text-[#FF7565]"
              >
                sreyabiju3@gmail.com
              </a>
            </div>

            <div className="bg-[#263740] p-6 rounded-lg border border-gray-700">
              <p className="text-[#FF7565] mb-2">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/sreya-biju-993038259"
                target="_blank"
                rel="noreferrer"
                className="text-gray-300 hover:text-[#FF7565]"
              >
                Visit my LinkedIn → 
              </a>
            </div>

            

          </div>

          {/* Contact Message */}

          <div className="bg-[#263740] p-8 rounded-xl border border-gray-700">

            <h3 className="text-2xl font-semibold mb-4">
              Interested in working together?
            </h3>

            <p className="text-gray-400 leading-7 mb-8">
              Whether you have a job opportunity, project idea
              or just want to connect, I'd love to hear from you.
            </p>

            <a
              href="mailto:yourmail@example.com"
              className="inline-block bg-[#FF7565] text-white px-7 py-3 rounded-md hover:bg-[#e96355] transition"
            >
              Send Me an Email
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}