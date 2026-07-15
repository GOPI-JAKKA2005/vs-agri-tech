import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description, align = "center" }) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
      className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow ? (
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-agri-green">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-black text-agri-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-slate-600">{description}</p> : null}
    </motion.div>
  );
}
