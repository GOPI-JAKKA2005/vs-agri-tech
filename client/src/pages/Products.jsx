import { useEffect, useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";
import { categories, products as fallbackProducts } from "../data/siteData";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

export default function Products() {
  const { items: products } = useCollection("products", fallbackProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setPageMeta("Products", "Search and explore VS AGRI TECH crop medicines, pesticides, fertilizers, seeds, and growth promoters.");
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        !normalized ||
        [product.name, product.category, product.description, product.benefits]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });
  }, [category, products, query]);

  return (
    <>
      <section className="bg-agri-field py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Products"
            title="Agriculture inputs for healthier crops"
            description="Search by product name, category, benefit, or crop challenge."
          />
          <div className="mt-10 grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_auto]">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                className="focus-ring h-12 w-full rounded-md border border-slate-200 pl-11 pr-4 text-sm"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {["All", ...categories].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`focus-ring rounded-md px-4 py-2 text-sm font-bold transition ${
                    category === item ? "bg-agri-green text-white" : "bg-agri-field text-slate-700 hover:bg-green-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onView={setSelected} />
            ))}
          </div>
          {!filtered.length ? (
            <p className="mt-10 rounded-lg border border-slate-200 bg-white p-6 text-center text-sm font-bold text-slate-600">
              No products match the current search.
            </p>
          ) : null}
        </div>
      </section>

      {selected ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-agri-ink/80 p-4" role="dialog" aria-modal="true">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-auto rounded-lg bg-white shadow-soft">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-agri-blue">{selected.category}</p>
                <h2 className="text-2xl font-black text-agri-ink">{selected.name}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200">
                <FiX aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="grid gap-6 p-5 md:grid-cols-[0.95fr_1.05fr]">
              <div className="flex items-center justify-center rounded-lg bg-agri-field p-4">
                <img
                  src={selected.imageUrl}
                  alt={selected.name}
                  className="max-h-[380px] w-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm leading-7 text-slate-600">{selected.description}</p>
                <div className="mt-5 space-y-4">
                  <div>
                    <h3 className="font-black text-agri-ink">Benefits</h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">{selected.benefits}</p>
                  </div>
                  <div>
                    <h3 className="font-black text-agri-ink">Dosage</h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">{selected.dosage}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}