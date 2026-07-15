import { useState } from "react";
import { FiPlayCircle, FiX } from "react-icons/fi";

function isVideoFile(url = "") {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

export default function VideoCard({ video }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-soft">
        <button type="button" onClick={() => setOpen(true)} className="group focus-ring relative block aspect-video w-full overflow-hidden bg-agri-ink">
          <img src={video.thumbnailUrl} alt={video.title} loading="lazy" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-agri-ink/25" />
          <span className="absolute inset-0 flex items-center justify-center text-white">
            <FiPlayCircle size={58} aria-hidden="true" />
          </span>
        </button>
        <div className="p-5">
          <h3 className="text-xl font-black text-agri-ink">{video.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{video.description}</p>
        </div>
      </article>

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-agri-ink/80 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-soft">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <h3 className="font-black text-agri-ink">{video.title}</h3>
              <button type="button" onClick={() => setOpen(false)} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200">
                <FiX aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="aspect-video bg-agri-ink">
              {video.videoUrl ? (
                isVideoFile(video.videoUrl) ? (
                  <video src={video.videoUrl} controls className="h-full w-full" />
                ) : (
                  <iframe
                    src={video.videoUrl}
                    title={video.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )
              ) : (
                <img src={video.thumbnailUrl} alt={video.title} className="h-full w-full object-cover opacity-90" />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
