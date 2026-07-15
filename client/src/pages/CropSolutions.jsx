import { useEffect } from "react";
import SectionHeader from "../components/SectionHeader";
import VideoCard from "../components/VideoCard";
import { cropSolutions, videos as fallbackVideos } from "../data/siteData";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

export default function CropSolutions() {
  const { items: videos } = useCollection("videos", fallbackVideos);

  useEffect(() => {
    setPageMeta("Crop Solutions", "Crop protection, disease management, soil health, nutrition, and yield improvement solutions.");
  }, []);

  return (
    <>
      <section className="bg-agri-ink py-16 text-white">
        <div className="container-page max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-agri-yellow">Crop Solutions</p>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">Field-focused support for better crop decisions</h1>
          <p className="mt-5 text-lg leading-8 text-slate-200">
            Integrated crop protection, nutrition, and agronomy guidance for healthier plants and stronger yields.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page space-y-10">
          {cropSolutions.map((solution, index) => (
            <article
              key={solution.title}
              className={`grid gap-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-2 lg:items-center ${
                index % 2 ? "lg:[&>img]:order-2" : ""
              }`}
            >
              <img src={solution.imageUrl} alt={solution.title} loading="lazy" className="aspect-[4/3] rounded-lg object-cover" />
              <div>
                <p className="text-sm font-black uppercase tracking-[0.14em] text-agri-green">
                  Solution {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-3xl font-black text-agri-ink">{solution.title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{solution.description}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {["Scout", "Plan", "Apply"].map((step) => (
                    <span key={step} className="rounded-md bg-agri-field px-4 py-3 text-center text-sm font-black text-agri-green">
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-agri-field py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Educational Content"
            title="Training videos for practical field work"
            description="Use the admin portal to publish product demonstrations, farmer success stories, and training videos."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {videos.slice(0, 3).map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
