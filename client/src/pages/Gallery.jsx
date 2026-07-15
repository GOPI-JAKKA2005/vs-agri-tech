import { useEffect, useMemo, useState } from "react";
import { FiX } from "react-icons/fi";
import GalleryCard from "../components/GalleryCard";
import SectionHeader from "../components/SectionHeader";
import { gallery as fallbackGallery } from "../data/siteData";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

const filters = ["All", "Agriculture Events", "Product Images", "Farm Demonstrations"];

export default function Gallery() {
  const { items: gallery } = useCollection("gallery", fallbackGallery);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setPageMeta("Gallery", "View VS AGRI TECH agriculture events, product images, and farm demonstrations.");
  }, []);

  const filtered = useMemo(
    () => gallery.filter((item) => filter === "All" || item.category === filter),
    [filter, gallery]
  );

  return (
    <>
      <section className="bg-agri-field py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Gallery"
            title="Events, products, and field demonstrations"
            description="A visual view of company activities, product education, and on-ground agricultural support."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`focus-ring rounded-md px-4 py-2 text-sm font-bold transition ${
                  filter === item ? "bg-agri-green text-white" : "bg-white text-slate-700 hover:bg-green-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <GalleryCard key={item.id} item={item} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>

      {selected ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-agri-ink/85 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-soft">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-agri-blue">{selected.category}</p>
                <h2 className="text-xl font-black text-agri-ink">{selected.title}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200">
                <FiX aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <img src={selected.imageUrl} alt={selected.title} className="max-h-[78vh] w-full object-contain bg-agri-ink" />
          </div>
        </div>
      ) : null}
    </>
  );
}
