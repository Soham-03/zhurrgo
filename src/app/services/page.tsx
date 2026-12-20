import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Pest control services for every kind of pest — cockroaches, termites, bedbugs, rodents, mosquitoes, birds and wood borers.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        title="Every pest has a"
        accent="weak spot."
        body="Eight specialist treatments, each designed around how that pest lives, breeds and spreads."
      />
      <section className="py-20">
        <div className="container-z grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} index={i} />
          ))}
        </div>
      </section>
      <ProcessSteps />
      <CtaBand />
    </>
  );
}
