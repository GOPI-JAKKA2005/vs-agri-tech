import { useEffect } from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import AdminPageHeader from "./AdminPageHeader";
import { useCollection } from "../hooks/useCollection";
import { setPageMeta } from "../utils/seo";

export default function AdminContacts() {
  const { items: contacts } = useCollection("contacts", []);

  useEffect(() => {
    setPageMeta("Admin Contacts", "View VS AGRI TECH contact submissions.");
  }, []);

  return (
    <>
      <AdminPageHeader
        title="Contact Management"
        description="View contact form submissions stored in Firestore."
      />
      <div className="grid gap-5">
        {contacts.map((contact) => (
          <article key={contact.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-xl font-black text-agri-ink">{contact.subject}</h2>
                <p className="mt-1 text-sm font-bold text-agri-green">{contact.name}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm font-bold text-slate-600">
                <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 hover:text-agri-green">
                  <FiPhone aria-hidden="true" />
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-agri-green">
                  <FiMail aria-hidden="true" />
                  {contact.email}
                </a>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">{contact.message}</p>
          </article>
        ))}
        {!contacts.length ? (
          <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-sm font-bold text-slate-600">
            No contact submissions yet.
          </p>
        ) : null}
      </div>
    </>
  );
}
