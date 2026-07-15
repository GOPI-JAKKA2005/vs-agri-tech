import { useState } from "react";
import { useCollection } from "../hooks/useCollection";

function isActive(banner) {
  if (banner.status !== "Active") return false;
  const today = new Date().toISOString().slice(0, 10);
  return (!banner.startDate || banner.startDate <= today) &&
    (!banner.endDate || banner.endDate >= today);
}

export default function FestivalBanner() {
  const { items } = useCollection("festivalBanners", []);
  const active = items.filter(isActive);
  const [closed, setClosed] = useState(false);

  if (!active.length || closed) return null;
  const banner = active[0];

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-4"
      onClick={() => setClosed(true)}
    >
      <div
        className="relative w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setClosed(true)}
          className="absolute -top-4 -right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-black text-black shadow-lg hover:bg-gray-100"
        >
          &#x2715;
        </button>
        <img
          src={banner.imageUrl}
          alt={banner.title}
          className="w-full rounded-lg object-contain"
          style={{ maxHeight: "80vh" }}
        />
        {banner.message ? (
          <p className="mt-3 text-center text-lg font-black text-white drop-shadow">
            {banner.message}
          </p>
        ) : null}
        {banner.linkUrl ? (
          
           <a> href={banner.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-agri-green py-3 text-sm font-black text-white hover:bg-green-700"
          
            CONTINUE TO WEBSITE
          </a>
        ) : (
          <button
            onClick={() => setClosed(true)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-agri-green py-3 text-sm font-black text-white hover:bg-green-700"
          >
            CLOSE
          </button>
        )}
      </div>
    </div>
  );
}