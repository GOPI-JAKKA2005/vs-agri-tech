import { useEffect } from "react";
import AdminResourcePage from "./AdminResourcePage";
import { gallery } from "../data/siteData";
import { setPageMeta } from "../utils/seo";

const fields = [
  { name: "title", label: "Title", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: ["Agriculture Events", "Product Images", "Farm Demonstrations"],
    required: true
  },
  { name: "imageUrl", label: "Image URL", uploadType: "image", required: true }
];

const columns = [
  {
    key: "imageUrl",
    label: "Image",
    render: (item) => <img src={item.imageUrl} alt={item.title} className="h-14 w-20 rounded-md object-cover" />
  },
  { key: "title", label: "Title" },
  { key: "category", label: "Category" }
];

export default function AdminGallery() {
  useEffect(() => {
    setPageMeta("Admin Gallery", "Manage VS AGRI TECH gallery images.");
  }, []);

  return (
    <AdminResourcePage
      title="Image Management"
      description="Upload images through ImgBB and store image details in Firestore."
      collectionName="gallery"
      fallback={gallery}
      fields={fields}
      columns={columns}
    />
  );
}
