import { NavLink } from "react-router-dom";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { company, logo, navLinks } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-agri-ink text-white">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <img src={logo} alt={company.name} className="h-24 w-56 rounded-md bg-white object-contain p-2" />
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">{company.overview}</p>
        </div>

        <div>
          <h3 className="text-base font-black">Quick Links</h3>
          <div className="mt-4 grid gap-2">
            {navLinks.map((link) => (
              <NavLink key={link.href} to={link.href} className="text-sm text-slate-300 hover:text-agri-yellow">
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base font-black">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p className="flex gap-3">
              <FiMapPin className="mt-1 shrink-0 text-agri-yellow" />
              <span>{company.address}</span>
            </p>
            <a className="flex gap-3 hover:text-agri-yellow" href={`tel:${company.phone.replace(/\s/g, "")}`}>
              <FiPhone className="mt-1 shrink-0 text-agri-yellow" />
              <span>{company.phone}</span>
            </a>
            <a className="flex gap-3 hover:text-agri-yellow" href={`mailto:${company.email}`}>
              <FiMail className="mt-1 shrink-0 text-agri-yellow" />
              <span>{company.email}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} VS AGRI TECH Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
