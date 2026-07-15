import { useEffect } from "react";
import AdminResourcePage from "./AdminResourcePage";
import { categories, products } from "../data/siteData";
import { setPageMeta } from "../utils/seo";

const fields = [
  { name: "name", label: "Product Name", required: true },
  { name: "category", label: "Category", type: "select", options: categories, required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "benefits", label: "Benefits", type: "textarea", required: true },
  { name: "dosage", label: "Dosage", type: "textarea", required: true },
  { name: "imageUrl", label: "Image URL", uploadType: "image", required: true },
  { name: "status", label: "Status", type: "select", options: ["active", "draft"], defaultValue: "active" }
];

const columns = [
  {
    key: "imageUrl",
    label: "Image",
    render: (item) => <img src={item.imageUrl} alt={item.name} className="h-14 w-20 rounded-md object-cover" />
  },
  { key: "name", label: "Product" },
  { key: "category", label: "Category" },
  {
    key: "status",
    label: "Status",
    render: (item) => (
      <span className="rounded-md bg-agri-field px-2 py-1 text-xs font-black text-agri-green">
        {item.status || "active"}
      </span>
    )
  }
];

export default function AdminProducts() {
  useEffect(() => {
    setPageMeta("Admin Products", "Manage VS AGRI TECH products.");
  }, []);

  return (
    <AdminResourcePage
      title="Product Management"
      description="Create, edit, and delete products with category, benefits, dosage, image URL, and status."
      collectionName="products"
      fallback={products}
      fields={fields}
      columns={columns}
    />
  );
}
