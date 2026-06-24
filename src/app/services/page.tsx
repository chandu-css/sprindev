import ServiceCard from "../../components/ServiceCard";
import SectionTitle from "../../components/SectionTitle";
import { services } from "../../data/services";

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <SectionTitle
        title="Technology Services"
        subtitle="Helping organizations innovate and scale."
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map(service => (
          <ServiceCard
            key={service.title}
            {...service}
          />
        ))}
      </div>

    </section>
  );
}