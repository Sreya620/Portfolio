export default function Footer() {
  return (
    <footer className="bg-[#0B171D] text-gray-400 py-8 px-8 border-t border-gray-700">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

       

        <p className="text-sm text-center">
          © 2026 Sreya Biju. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-[#FF7565] hover:text-white transition"
        >
          Back to Top ↑
        </a>

      </div>

    </footer>
  );
}