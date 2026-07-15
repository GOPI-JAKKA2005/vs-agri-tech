import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiPhoneCall } from "react-icons/fi";
import { company, logo } from "../data/siteData";

const heroImage =
  "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1800&q=85";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[72svh] overflow-hidden bg-agri-ink text-white md:min-h-[78svh]">
      <img
        src={heroImage}
        alt="Green agricultural fields"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-agri-ink via-agri-ink/72 to-agri-ink/25" />
      <div className="container-page flex min-h-[72svh] items-center py-16 md:min-h-[78svh]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <img src={logo} alt={company.name} className="h-28 w-60 rounded-md bg-white/95 object-contain p-3 shadow-soft sm:h-32 sm:w-72" />
          <p className="mt-7 inline-flex rounded-md bg-agri-yellow px-4 py-2 text-sm font-black text-agri-ink">
            {company.tagline}
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            {company.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100">
            Trusted agriculture medicines, pesticides, fertilizers, seeds, growth promoters, and field-ready crop solutions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-agri-green px-5 py-3 text-sm font-black text-white shadow-soft transition hover:bg-green-700"
            >
              View Products
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-black text-agri-ink transition hover:bg-agri-yellow"
            >
              <FiPhoneCall aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
