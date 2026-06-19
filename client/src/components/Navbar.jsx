// navbar compo
function Navbar() {
  const logoColors = [
    "text-pink-500",
    "text-purple-500",
    "text-teal-500",
    "text-orange-400",
    "text-pink-400",
    "text-purple-400",
    "text-teal-400",
  ];

  const logoText = "Kidrove";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* logo */}
        <div className="font-heading font-extrabold text-2xl flex">
          {logoText.split("").map((letter, index) => (
            <span key={index} className={logoColors[index % logoColors.length]}>
              {letter}
            </span>
          ))}
        </div>

        {/* nav links, hidden on small screens to keep it simple */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-brandPink transition-colors">Find Activities</a>
          <a href="#" className="hover:text-brandPink transition-colors">Blog</a>
          <a href="#" className="hover:text-brandPink transition-colors">FAQ</a>
          <a href="#" className="hover:text-brandPink transition-colors">Get In Touch</a>
        </div>

        <button className="bg-brandPink text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-pink-600 transition-colors">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
