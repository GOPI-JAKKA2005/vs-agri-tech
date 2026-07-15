import { useEffect } from "react";
import AdminResourcePage from "./AdminResourcePage";
import { setPageMeta } from "../utils/seo";

const fields = [
  { name: "title", label: "Banner Title", required: true },
  {
    name: "festival",
    label: "Festival / Occasion",
    type: "select",
    required: true,
    options: [
      "Diwali", "Holi", "Eid", "Christmas", "New Year",
      "Pongal", "Onam", "Ugadi", "Sankranti", "Navratri",
      "Dussehra", "Independence Day", "Republic Day",
      "Farmers Day", "Harvest Festival", "Other"
    ]
  },
  { name: "imageUrl", label: "Banner Image", required: true, uploadType: "image" },
  { name: "linkUrl", label: "Link URL (optional)" },
  { name: "startDate", label: "Display From", type: "date", required: true },
  { name: "endDate", label: "Display Until", type: "date", required: true },
  { name: "status", label: "Status", type: "select", required: true, options: ["Active", "Inactive"] },
  { name: "message", label: "Greeting Message", type: "textarea", rows: 3 }
];

const columns = [
  {
    key: "imageUrl",
    label: "Banner",
    render: (item) =>
      item.imageUrl ? (
        <img src={item.imageUrl} alt={item.title} className="h-14 w-24 rounded-md object-cover" />
      ) : (
        <span className="text-slate-400">No image</span>
      )
  },
  { key: "title", label: "Title" },
  { key: "festival", label: "Festival" },
  {
    key: "status",
    label: "Status",
    render: (item) => (
      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-black ${
        item.status === "Active" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
      }`}>
        {item.status || "Inactive"}
      </span>
    )
  },
  { key: "startDate", label: "From" },
  { key: "endDate", label: "Until" }
];

export default function AdminFestivalBanners() {
  useEffect(() => {
    setPageMeta("Admin Festival Banners", "Manage VS AGRI TECH festival banners.");
  }, []);

  return (
    <AdminResourcePage
      title="Festival Banner Management"
      description="Add, edit, and remove seasonal festival banners displayed on the website. Set display dates and link URLs for each banner."
      collectionName="festivalBanners"
      fallback={[]}
      fields={fields}
      columns={columns}
    />
  );
}