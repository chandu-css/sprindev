import SectionTitle from "../../components/SectionTitle";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <SectionTitle
        title="About Sprindev"
        subtitle="Engineering software solutions for businesses, institutions and innovators."
      />

      <div className="space-y-8">

        <div>
          <h3 className="mb-4 text-2xl font-semibold">
            Our Story
          </h3>

          <p className="text-gray-400">
            Sprindev was founded with a vision to build
            impactful software products and innovative
            technology solutions.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-2xl font-semibold">
            Mission
          </h3>

          <p className="text-gray-400">
            Deliver reliable, scalable and innovative
            software solutions.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-2xl font-semibold">
            Vision
          </h3>

          <p className="text-gray-400">
            Become a trusted global technology partner.
          </p>
        </div>

      </div>
    </section>
  );
}