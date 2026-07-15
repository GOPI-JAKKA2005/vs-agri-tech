import { getOptimizedCloudinaryVideoUrl } from "./mediaCompression";

export async function uploadVideoToCloudinary(file) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary settings are missing. Add cloud name and upload preset to client/.env.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/video/upload`, {
    method: "POST",
    body: formData
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || "Video upload failed.");
  }

  return {
    videoUrl: getOptimizedCloudinaryVideoUrl(data.secure_url),
    thumbnailUrl: data.secure_url.replace(/\.(mp4|mov|webm)$/i, ".jpg")
  };
}
