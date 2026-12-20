import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Zhurrgo for bookings, questions or business enquiries.",
};

const channels = [
  { icon: Phone, label: "Call us (toll-free)", value: contact.phone, href: contact.phoneHref },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Mail, label: "Business enquiries", value: contact.businessEmail, href: `mailto:${contact.businessEmail}` },
  { icon: Clock, label: "Hours", value: "Mon–Sun, 8 AM – 8 PM" },
  { icon: MapPin, label: "Head office", value: "Mumbai, Maharashtra" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} title="Let's talk" accent="pests." body="Questions, bookings or a strange bug you can't identify — we're here." />
      <section className="py-20">
        <div className="container-z grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-700 text-beige-50">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-forest-900/50">{c.label}</span>
                    <span className="font-semibold text-forest-900">{c.value}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.label} href={c.href} className="flex items-center gap-4 rounded-2xl border border-beige-300 bg-beige-50 p-4 transition hover:border-forest-600">
                  {inner}
                </a>
              ) : (
                <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-beige-300 bg-beige-50 p-4">
                  {inner}
                </div>
              );
            })}
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
