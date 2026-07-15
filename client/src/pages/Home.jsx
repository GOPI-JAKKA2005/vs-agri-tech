import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FiCpu, FiFeather, FiShield, FiUsers } from "react-icons/fi";
import Hero from "../components/Hero";
import FestivalBanner from "../components/FestivalBanner";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";
import { company, products as fallbackProducts, services, testimonials } from "../data/siteData";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

const icons = {
  shield: FiShield,
  leaf: FiFeather,
  users: FiUsers,
  cpu: FiCpu
};

export default function Home() {
  const { items: products } = useCollection("products", fallbackProducts);

  useEffect(() => {
    setPageMeta(
      "Agriculture Medicines and Crop Solutions",
      "VS AGRI TECH Pvt. Ltd. supplies crop protection, crop nutrition, fertilizers, seeds, and farm advisory solutions."
    );
  }, []);

  return (
    <>
      <Hero />
      <FestivalBanner />

      <section className="bg-white py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr_1fr]">
          {[
            { title: "Company Overview", text: company.overview },
            { title: "Mission", text: company.mission },
            { title: "Vision", text: company.vision }
          ].map((item) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-black text-agri-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-agri-field py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Featured Products"
            title="Crop inputs for every field stage"
            description="Explore crop protection, nutrition, seeds, and growth support categories designed for practical farming needs."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} onView={() => {}} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="focus-ring inline-flex rounded-md bg-agri-green px-5 py-3 text-sm font-black text-white transition hover:bg-green-700"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Services"
            title="Agriculture support beyond the product"
            description="Our team combines reliable inputs with field advisory, crop diagnosis, and seasonal planning."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = icons[service.icon];
              return (
                <motion.article
                  key={service.title}
                  whileHover={{ y: -4 }}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-agri-green text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-black text-agri-ink">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-agri-ink py-16 text-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="Testimonials"
            title="Trusted by field partners"
            description="Farmers and agri partners value practical guidance, dependable inputs, and responsive support."
          />
          <div className="mt-10">
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 4200, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              spaceBetween={24}
              breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.name} className="pb-12">
                  <article className="h-full rounded-lg bg-white p-6 text-agri-ink shadow-soft">
                    <p className="text-base leading-7 text-slate-700">
                      {'"'}
                      {testimonial.quote}
                      {'"'}
                    </p>
                    <p className="mt-5 font-black">{testimonial.name}</p>
                    <p className="text-sm font-bold text-agri-green">{testimonial.role}</p>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <section className="field-pattern py-16">
        <div className="container-page">
          <div className="grid gap-6 rounded-lg bg-white p-8 shadow-soft md:grid-cols-[1.4fr_auto] md:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-agri-orange">Contact CTA</p>
              <h2 className="mt-3 text-3xl font-black text-agri-ink">Need a crop solution for this season?</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Share your crop, region, and current field challenge. Our team will help you choose the right path.
              </p>
            </div>
            <Link
              to="/contact"
              className="focus-ring inline-flex justify-center rounded-md bg-agri-orange px-5 py-3 text-sm font-black text-white transition hover:bg-orange-600"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}