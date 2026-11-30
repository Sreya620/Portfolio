export default function About() {
  return (
    <section
      id="about"
      className="bg-[#101F27] text-white py-24 px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div className="space-y-8">

          <div className="flex items-center gap-5">
            <div className="text-[#FF7565] text-3xl">01</div>
            <div>
              <h3 className="text-xl font-semibold">Web Development</h3>
              <p className="text-gray-400">Building responsive web applications</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-[#FF7565] text-3xl">02</div>
            <div>
              <h3 className="text-xl font-semibold">Backend Development</h3>
              <p className="text-gray-400">Working with Python and Django</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-[#FF7565] text-3xl">03</div>
            <div>
              <h3 className="text-xl font-semibold">Application Development</h3>
              <p className="text-gray-400">Creating practical software solutions</p>
            </div>
          </div>

        </div>

        {/* Right Side */}

        <div>

          <p className="text-[#FF7565] uppercase tracking-widest mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold mb-6">
            About <span className="text-[#FF7565]">Me</span>
          </h2>

          <p className="text-gray-400 leading-8 mb-5">
           Hi I'am Sreya Biju, I'am a Computer Science graduate with a strong interest in building practical and user-friendly web applications. I have hands-on experience working with Python, Django, HTML, CSS, and other web technologies through academic projects and practical development.
          </p>

          <p className="text-gray-400 leading-8">

I have completed an internship, where I gained valuable exposure to working in a professional environment and improving my technical skills. I enjoy exploring new technologies, solving problems, and turning ideas into functional applications.
           
           
          </p>

          <div className="mt-8 flex gap-10">

            <div>
              <h3 className="text-3xl font-bold text-[#FF7565]">B.Tech</h3>
              <p className="text-gray-400 text-sm">Computer Science</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#FF7565]">Python</h3>
              <p className="text-gray-400 text-sm">Django Training</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}