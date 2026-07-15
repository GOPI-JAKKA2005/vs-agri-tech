import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export default function ProductCard({ product, onView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-soft"
    >
      <img src={product.imageUrl} alt={product.name} loading="lazy" className="w-full object-contain transition duration-500 hover:scale-105" />
      <div className="p-5">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-agri-blue">{product.category}</p>
        <h3 className="mt-2 text-xl font-black text-agri-ink">{product.name}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{product.description}</p>
        <button
          type="button"
          onClick={() => onView(product)}
          className="focus-ring mt-5 inline-flex items-center gap-2 rounded-md bg-agri-field px-4 py-2 text-sm font-bold text-agri-green transition hover:bg-agri-green hover:text-white"
        >
          Details
          <FiArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}