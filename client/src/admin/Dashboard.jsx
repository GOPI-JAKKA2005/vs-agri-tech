import { useEffect } from "react";
import AdminPageHeader from "./AdminPageHeader";
import StatCard from "../components/StatCard";
import {
  announcements as fallbackAnnouncements,
  gallery as fallbackGallery,
  products as fallbackProducts,
  videos as fallbackVideos
} from "../data/siteData";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

export default function Dashboard() {
  const { items: products } = useCollection("products", fallbackProducts);
  const { items: gallery } = useCollection("gallery", fallbackGallery);
  const { items: videos } = useCollection("videos", fallbackVideos);
  const { items: announcements } = useCollection("announcements", fallbackAnnouncements);
  const { items: contacts } = useCollection("contacts", []);

  useEffect(() => {
    setPageMeta("Admin Dashboard", "VS AGRI TECH admin dashboard.");
  }, []);

  const stats = [
    { label: "Total Products", value: products.length, tone: "green" },
    { label: "Total Images", value: gallery.length, tone: "blue" },
    { label: "Total Videos", value: videos.length, tone: "yellow" },
    { label: "Total Announcements", value: announcements.length, tone: "orange" },
    { label: "Total Contact Messages", value: contacts.length, tone: "green" }
  ];
  const maxValue = Math.max(...stats.map((stat) => stat.value), 1);

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Live overview of website content, uploaded media, announcements, and contact messages."
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-agri-ink">Content Overview</h2>
          <div className="mt-6 space-y-4">
            {stats.slice(0, 4).map((stat) => (
              <div key={stat.label}>
                <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-600">
                  <span>{stat.label}</span>
                  <span>{stat.value}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-agri-green"
                    style={{ width: `${Math.max(8, (stat.value / maxValue) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-agri-ink">Upload Statistics</h2>
          <div className="mt-6 grid h-64 grid-cols-4 items-end gap-4">
            {stats.slice(0, 4).map((stat) => (
              <div key={stat.label} className="flex h-full flex-col justify-end gap-3 text-center">
                <div
                  className="mx-auto w-full rounded-t-md bg-agri-blue"
                  style={{ height: `${Math.max(12, (stat.value / maxValue) * 100)}%` }}
                />
                <span className="text-xs font-bold text-slate-600">{stat.label.replace("Total ", "")}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
