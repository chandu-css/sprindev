import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-32">

      <div
        className="
          mx-auto
          max-w-6xl
          rounded-[40px]
          border
          border-white/10
          bg-gradient-to-r
          from-blue-900/30
          via-purple-900/30
          to-cyan-900/30
          p-16
          text-center
        "
      >
        <h2
          className="
            text-5xl
            font-bold
          "
        >
          Let's Build Something Exceptional
        </h2>

        <p
          className="
            mx-auto
            mt-6
            max-w-3xl
            text-xl
            text-gray-300
          "
        >
          Whether you're a startup, educational institution,
          or enterprise, Sprindev can help bring your vision
          to life.
        </p>

        <Link
          href="/contact"
          className="
            mt-10
            inline-block
            rounded-full
            bg-blue-600
            px-8
            py-4
            font-medium
          "
        >
          Talk To Sprindev
        </Link>

      </div>

    </section>
  );
}
