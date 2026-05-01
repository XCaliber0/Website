import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { profile } from "../mock";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/resume", label: "Resume" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur transition-[border,box-shadow] duration-300 ${
        scrolled ? "border-b border-slate-200 shadow-[0_1px_0_rgba(0,0,0,0.02)]" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-[hsl(var(--navy))] overflow-hidden">
            <img
              src={profile.logoImage}
              alt={`${profile.name} logo`}
              className="w-8 h-8 object-contain"
            />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-[hsl(var(--navy))]">{profile.name}</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono">
              {profile.title}
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-link text-[14px] tracking-wide ${
                  isActive
                    ? "text-[hsl(var(--navy))] font-medium active"
                    : "text-slate-600 hover:text-[hsl(var(--navy))]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/resume"
            className="ml-2 inline-flex items-center text-[13px] font-medium text-white bg-[hsl(var(--navy))] hover:bg-[hsl(var(--navy-deep))] transition-colors px-4 py-2 rounded-sm"
          >
            Get Resume
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden p-2 -mr-2 text-[hsl(var(--navy))]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-2 py-3 text-[15px] border-b border-slate-100 last:border-0 ${
                    isActive ? "text-[hsl(var(--navy))] font-medium" : "text-slate-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
