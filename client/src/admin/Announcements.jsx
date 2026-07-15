import { useEffect } from "react";
import AdminResourcePage from "./AdminResourcePage";
import { announcements } from "../data/siteData";
import { setPageMeta } from "../utils/seo";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "publishDate", label: "Publish Date", type: "date", required: true }
];

const columns = [
  { key: "title", label: "Title" },
  { key: "description", label: "Description" },
  { key: "publishDate", label: "Publish Date" }
];

export default function AdminAnnouncements() {
  useEffect(() => {
    setPageMeta("Admin Announcements", "Manage VS AGRI TECH announcements.");
  }, []);

  return (
    <AdminResourcePage
      title="Announcement Management"
      description="Create, edit, and delete website announcements with publish dates."
      collectionName="announcements"
      fallback={announcements}
      fields={fields}
      columns={columns}
    />
  );
}
