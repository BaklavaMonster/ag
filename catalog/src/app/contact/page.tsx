import { home } from "../../content/home";

export const metadata = { title: "Contact — Andie Grande Estate" };

export default function ContactPage() {
  const { title, text, name, email } = home.enquiries;

  return (
    <article className="mx-auto max-w-5xl px-6 py-9 sm:py-12">
      <h1 className="text-3xl font-light tracking-tight text-neutral-800 lg:text-4xl">Contact</h1>
      <section className="mt-8 grid gap-5 border-t border-neutral-200 py-7 md:grid-cols-[1fr_2fr] md:gap-9 md:py-9 lg:gap-14">
        <h2 className="text-2xl font-light tracking-tight text-neutral-800">{title}</h2>
        <div className="space-y-6 leading-relaxed text-neutral-600">
          <p>{text}</p>
          <address className="space-y-1 not-italic text-neutral-800">
            <p>{name}</p>
            <a href={`mailto:${email}`} className="inline-block underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900">
              {email}
            </a>
          </address>
        </div>
      </section>
    </article>
  );
}
