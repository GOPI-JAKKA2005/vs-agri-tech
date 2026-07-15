import { useEffect } from "react";
import AdminResourcePage from "./AdminResourcePage";
import { videos } from "../data/siteData";
import { setPageMeta } from "../utils/seo";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "videoUrl", label: "Video URL", uploadType: "video", required: true },
  { name: "thumbnailUrl", label: "Thumbnail URL" }
];

const columns = [
  {
    key: "thumbnailUrl",
    label: "Thumbnail",
    render: (item) => <img src={item.thumbnailUrl} alt={item.title} className="h-14 w-20 rounded-md object-cover" />
  },
  { key: "title", label: "Title" },
  {
    key: "videoUrl",
    label: "Video",
    render: (item) =>
      item.videoUrl ? (
        <a href={item.videoUrl} target="_blank" rel="noreferrer" className="font-bold text-agri-blue hover:underline">
          Open video
        </a>
      ) : (
        "-"
      )
  }
];

export default function AdminVideos() {
  useEffect(() => {
    setPageMeta("Admin Videos", "Manage VS AGRI TECH videos.");
  }, []);

  return (
    <AdminResourcePage
      title="Video Management"
      description="Upload videos through Cloudinary and store video URLs, thumbnails, and descriptions in Firestore."
      collectionName="videos"
      fallback={videos}
      fields={fields}
      columns={columns}
    />
  );
}
