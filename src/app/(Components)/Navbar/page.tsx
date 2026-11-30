"use client";

function Navbar() {
  const menu = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#101F27] border-b border-gray-700 ">
      <div className="max-w-7xl mx-auto px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center justify-center gap-2 sm:gap-6 md:gap-10 w-full overflow-x-auto">
          {menu.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => scrollToSection(item.toLowerCase())}
              className="whitespace-nowrap text-sm sm:text-base font-medium text-white hover:text-purple-700 transition px-2 py-2"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;