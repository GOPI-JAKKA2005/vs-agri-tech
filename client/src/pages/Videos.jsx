import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import SectionHeader from "../components/SectionHeader";
import VideoCard from "../components/VideoCard";
import { videos as fallbackVideos } from "../data/siteData";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

export default function Videos() {
  const { items: videos } = useCollection("videos", fallbackVideos);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setPageMeta("Videos", "Watch product demonstrations, farmer success stories, and training videos from VS AGRI TECH.");
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return videos.filter((video) =>
      !normalized
        ? true
        : [video.title, video.description].filter(Boolean).some((value) => value.toLowerCase().includes(normalized))
    );
  }, [query, videos]);

  return (
    <section className="bg-agri-field py-16">
      <div className="container-page">
        <SectionHeader
          eyebrow="Videos"
          title="Product demonstrations and training"
          description="Search demonstrations, farmer stories, and training material published from the admin panel."
        />
        <label className="relative mx-auto mt-10 block max-w-2xl">
          <span className="sr-only">Search videos</span>
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search videos"
            className="focus-ring h-12 w-full rounded-md border border-slate-200 bg-white pl-11 pr-4 text-sm shadow-sm"
          />
        </label>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {filtered.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
