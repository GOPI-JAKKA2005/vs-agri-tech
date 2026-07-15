import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import SectionHeader from "../components/SectionHeader";
import { company } from "../data/siteData";
import { createContact } from "../services/firestore";
import { setPageMeta } from "../utils/seo";

const schema = yup.object({
  name: yup.string().required("Name is required."),
  phone: yup.string().required("Phone is required."),
  email: yup.string().email("Enter a valid email.").required("Email is required."),
  subject: yup.string().required("Subject is required."),
  message: yup.string().min(10, "Message should be at least 10 characters.").required("Message is required.")
});

export default function Contact() {
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(schema)
  });

  useEffect(() => {
    setPageMeta("Contact", "Contact VS AGRI TECH Pvt. Ltd. for crop products, advisory, and agriculture solutions.");
  }, []);

  const onSubmit = async (values) => {
    setStatus("");
    try {
      await createContact(values);
      reset();
      setStatus("Your message has been submitted.");
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <section className="bg-agri-field py-16">
      <div className="container-page">
        <SectionHeader
          eyebrow="Contact"
          title="Talk to VS AGRI TECH"
          description="Send your product, dealership, or crop solution inquiry and the team will respond."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { name: "name", label: "Name" },
                { name: "phone", label: "Phone" },
                { name: "email", label: "Email", type: "email" },
                { name: "subject", label: "Subject" }
              ].map((field) => (
                <label key={field.name} className="block">
                  <span className="text-sm font-bold text-agri-ink">{field.label}</span>
                  <input
                    type={field.type || "text"}
                    {...register(field.name)}
                    className="focus-ring mt-2 h-12 w-full rounded-md border border-slate-200 px-4 text-sm"
                  />
                  {errors[field.name] ? <span className="mt-1 block text-xs font-bold text-red-600">{errors[field.name]?.message}</span> : null}
                </label>
              ))}
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-bold text-agri-ink">Message</span>
              <textarea
                {...register("message")}
                rows="6"
                className="focus-ring mt-2 w-full rounded-md border border-slate-200 px-4 py-3 text-sm"
              />
              {errors.message ? <span className="mt-1 block text-xs font-bold text-red-600">{errors.message.message}</span> : null}
            </label>
            {status ? <p className="mt-4 rounded-md bg-agri-field px-4 py-3 text-sm font-bold text-agri-ink">{status}</p> : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-ring mt-6 inline-flex rounded-md bg-agri-green px-5 py-3 text-sm font-black text-white transition hover:bg-green-700 disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Send Message"}
            </button>
          </form>

          <div className="space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-agri-ink">Company Details</h2>
              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <p className="flex gap-3">
                  <FiMapPin className="mt-1 shrink-0 text-agri-green" />
                  <span>{company.address}</span>
                </p>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex gap-3 hover:text-agri-green">
                  <FiPhone className="mt-1 shrink-0 text-agri-green" />
                  <span>{company.phone}</span>
                </a>
                <a href={`mailto:${company.email}`} className="flex gap-3 hover:text-agri-green">
                  <FiMail className="mt-1 shrink-0 text-agri-green" />
                  <span>{company.email}</span>
                </a>
              </div>
            </div>
            <iframe
              title="VS AGRI TECH location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
              loading="lazy"
              className="h-80 w-full rounded-lg border border-slate-200 bg-white shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
