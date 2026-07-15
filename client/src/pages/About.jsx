import { useEffect } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { company, team, values } from "../data/siteData";
import { setPageMeta } from "../utils/seo";

export default function About() {
  useEffect(() => {
    setPageMeta("About Us", "Learn about VS AGRI TECH Pvt. Ltd., our mission, vision, values, and team.");
  }, []);

  return (
    <>
      <section className="bg-agri-ink py-16 text-white">
        <div className="container-page max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-agri-yellow">About Us</p>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">Agriculture solutions with field-first thinking</h1>
          <p className="mt-5 text-lg leading-8 text-slate-200">{company.overview}</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Company History"
              title="Built around farmer trust"
              description="VS AGRI TECH Pvt. Ltd. was created to bring dependable crop inputs, clear product education, and practical advisory closer to farmers and agri retailers."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-agri-field p-5">
                <h2 className="font-black text-agri-ink">Mission</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{company.mission}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-sky-50 p-5">
                <h2 className="font-black text-agri-ink">Vision</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{company.vision}</p>
              </div>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85"
            alt="Farmer working in a green crop field"
            className="aspect-[4/3] rounded-lg object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="bg-agri-field py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Core Values"
            title="What guides our work"
            description="The company is shaped by responsible, practical, and long-term thinking for agriculture."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <motion.div
                key={value}
                whileHover={{ y: -3 }}
                className="rounded-lg border border-slate-200 bg-white p-5 text-center text-sm font-black text-agri-ink shadow-sm"
              >
                {value}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Team"
            title="People behind the field support"
            description="A practical mix of agronomy, product quality, and farmer engagement teams."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <article key={member.name} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <img src={member.imageUrl} alt={member.name} className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-black text-agri-ink">{member.name}</h3>
                  <p className="mt-1 text-sm font-bold text-agri-green">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
