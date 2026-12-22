import Link from "next/link";

export function CtaBand() {
  return (
    <section className="bg-forest text-white">
      <div className="wrap py-16 text-center sm:py-20">
        <h2 className="text-3xl font-semibold sm:text-4xl">Let’s Create a Cleaner Tomorrow, Together.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/85">
          Partner with us to manage your organisation’s waste responsibly. Speak with our team about a collection arrangement that meets your requirements and applicable regulations.
        </p>
        <Link href="/contact#enquiry" className="btn-light mt-8">Request a Collection</Link>
      </div>
    </section>
  );
}
