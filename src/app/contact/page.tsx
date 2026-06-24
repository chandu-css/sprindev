export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">

      <h1 className="mb-4 text-5xl font-bold">
        Contact Us
      </h1>

      <p className="mb-10 text-gray-400">
        Let's build something great together.
      </p>

      <form className="space-y-6">

        <input
          placeholder="Name"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <input
          placeholder="Email"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <input
          placeholder="Organization"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <textarea
          rows={6}
          placeholder="Message"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <button
          className="
          rounded-xl
          bg-blue-600
          px-6
          py-3
        "
        >
          Send Message
        </button>

      </form>

    </section>
  );
}