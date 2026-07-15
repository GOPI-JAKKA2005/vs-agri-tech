import { motion } from "framer-motion";
import { FiMaximize2 } from "react-icons/fi";

export default function GalleryCard({ item, onOpen }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      onClick={() => onOpen(item)}
      className="group focus-ring relative aspect-[4/3] overflow-hidden rounded-lg bg-agri-field text-left shadow-sm"
    >
      <img src={item.imageUrl} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-agri-ink/80 via-agri-ink/15 to-transparent" />
      <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-agri-green opacity-0 shadow-sm transition group-hover:opacity-100">
        <FiMaximize2 aria-hidden="true" />
      </span>
      <span className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <span className="block text-xs font-black uppercase tracking-[0.14em] text-agri-yellow">{item.category}</span>
        <span className="mt-1 block text-lg font-black">{item.title}</span>
      </span>
    </motion.button>
  );
}
