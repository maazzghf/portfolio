import { useEffect, useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export default function Navbar() {
  const [isOpen, setIsopen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  const links = ["Home", "About", "Skills", "Projects", "Services", "Contact"];

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed top-0 w-full z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-green-600 font-orbitron font-bold text-xl">AFSSA <span className="dark:text-white">ILYASS</span></div>

          <div className="flex items-center gap-4">
            {/* Links */}
            <div className="hidden md:flex space-x-6 items-center">
              {links.map((link, index) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-700 dark:text-gray-200 hover:text-green-500 transition-colors duration-200"
                >
                  {link}
                </a>
              ))}

              {/* Switch Mode Button */}
              <button
                onClick={toggleDarkMode}
                className="text-xl text-gray-700 dark:text-white focus:outline-none"
                title="Toggle Dark Mode"
              >
                {darkMode ? <MdLightMode /> : <MdDarkMode />}
              </button>
            </div>

            {/* Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setIsopen(!isOpen)}
                className="text-gray-700 dark:text-white focus:outline-none"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white dark:bg-gray-900">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block text-gray-700 dark:text-gray-200 hover:text-green-500 transition"
            >
              {link}
            </a>
          ))}

          {/* Mode Switch in Mobile */}
          <button
            onClick={toggleDarkMode}
            className="mt-2 text-xl text-gray-700 dark:text-white focus:outline-none"
            title="Toggle Dark Mode"
          >
            {darkMode ? <MdLightMode /> : <MdDarkMode />}
          </button>
        </div>
      )}
    </nav>
  );
}
