import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiShield, FiX } from "react-icons/fi";
import { company, logo, navLinks } from "../data/siteData";
import InstallButton from "./InstallButton";

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-bold transition ${
    isActive ? "bg-agri-green text-white" : "text-slate-700 hover:bg-agri-field hover:text-agri-green"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav className="container-page flex min-h-[76px] items-center justify-between gap-4">
        <NavLink to="/" className="focus-ring flex min-w-0 items-center gap-3 rounded-md py-2">
          <img src={logo} alt={company.name} className="h-12 w-28 object-contain sm:h-14 sm:w-36" />
          <span className="hidden text-sm font-black leading-tight text-agri-ink sm:block">
            <span className="block">VS AGRI TECH</span>
            <span className="text-xs font-bold text-agri-green">{company.tagline}</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} to={link.href} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <InstallButton />
          <NavLink
            to="/admin"
            className="focus-ring inline-flex items-center gap-2 rounded-md bg-agri-ink px-4 py-2 text-sm font-bold text-white transition hover:bg-agri-blue"
          >
            <FiShield aria-hidden="true" />
            Admin Login
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-700 lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-page flex flex-col gap-2 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <InstallButton />
              <NavLink
                to="/admin"
                onClick={() => setOpen(false)}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-agri-ink px-4 py-2 text-sm font-bold text-white"
              >
                <FiShield aria-hidden="true" />
                Admin Login
              </NavLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
