import Image from "next/image";
export default function Home() {
  return (
    <section
      id="home"
      className=" min-h-screen bg-[#101F27] text-white flex items-center px-8 pt-28 pb-16"
    >

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

       

        <div>

          <p className="text-[#FF7565] text-lg font-semibold mb-5">
            Hello, Welcome to my Portfolio!
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
            I'm <span className="text-[#FF7565]">Sreya Biju</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Python Full Stack Developer
          </h2>

          <p className="text-gray-400 text-lg leading-8 mb-8 max-w-lg">
            I'm a Computer Science graduate passionate about
            developing web applications and exploring new
            technologies. <br /> 
            I enjoy creating user-friendly
            applications and turning ideas into reality.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4">

            <a
              href="#contact"
              className="bg-[#FF7565] text-white px-7 py-3 rounded-md font-medium hover:bg-[#e96355] transition"
            >
              Get in Touch
            </a>

            <a
              href="#projects"
              className="border border-[#FF7565] text-white px-7 py-3 rounded-md font-medium hover:bg-[#FF7565] transition"
            >
              My Projects
            </a>

          </div>

          {/* Links */}

          <div className="flex gap-6 mt-10 text-gray-400">

          

            <a href="https://www.linkedin.com/in/sreya-biju-993038259" target="_blank" rel="noreferrer"
              className="hover:text-[#FF7565] transition">
              LinkedIn
            </a>

          </div>

        </div>


        {/* Right Side - Profile Image */}

        <div className="flex justify-center items-center">

          <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">

          

    
<div className="relative w-72 h-96 mx-auto">

 
  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#FF7565]"></div>

  {/* Profile picture */}
  <div className="relative w-full h-full overflow-hidden rounded-2xl border-2 border-[#FF7565] shadow-xl">
    <Image
      src="/PASSPORTSIZEME.jpeg"
      alt="My Profile"
      fill
      className="object-cover object-center"
      priority
    />
  </div>

</div>

          

          </div>

        </div>

      </div>

    </section>
  );
}