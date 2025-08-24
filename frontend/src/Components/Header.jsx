import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-indigo-900 text-white p-3 sm:p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-center sm:text-left">
          Resumind
        </h1>
        <nav className="flex flex-wrap justify-center sm:justify-end gap-2 sm:gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md font-semibold text-sm sm:text-base ${
                isActive ? "bg-purple-600 text-white" : "text-gray-200 hover:bg-purple-500 hover:text-white transition"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/upload"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md font-semibold text-sm sm:text-base ${
                isActive ? "bg-purple-600 text-white" : "text-gray-200 hover:bg-purple-500 hover:text-white transition"
              }`
            }
          >
            Upload
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md font-semibold text-sm sm:text-base ${
                isActive ? "bg-purple-600 text-white" : "text-gray-200 hover:bg-purple-500 hover:text-white transition"
              }`
            }
          >
            History
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;