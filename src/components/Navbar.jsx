import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Sparkles, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", route: "/" },
  { label: "About", route: "/about" },
  { label: "Skills", route: "/skills" },
  { label: "Projects", route: "/portofolio" },
  { label: "Contact", route: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (route) => {
    navigate(route);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#080021]/90 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavigate("/")}
          className="flex items-center gap-2 text-left"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shadow-lg shadow-purple-500/50 shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-orange-200">
              Yeabsira AI
            </p>
            <p className="text-[11px] text-gray-400 hidden sm:block">
              Software &amp; AI Engineer
            </p>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2 text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.route;
            return (
              <button
                key={item.route}
                onClick={() => handleNavigate(item.route)}
                className={`px-3 py-1.5 rounded-full transition-all border ${
                  isActive
                    ? "bg-purple-500/25 text-purple-200 border-purple-400/60 shadow-sm shadow-purple-500/40"
                    : "bg-transparent text-gray-300 border-transparent hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 hover:bg-white/10 transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#080021]/95 backdrop-blur-md px-4 py-3 flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.route;
            return (
              <button
                key={item.route}
                onClick={() => handleNavigate(item.route)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all border ${
                  isActive
                    ? "bg-purple-500/25 text-purple-200 border-purple-400/60"
                    : "bg-transparent text-gray-300 border-transparent hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
