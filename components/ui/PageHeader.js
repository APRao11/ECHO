export default function PageHeader({ title, subtitle }) {
  return (
    <section className="px-6 py-12 text-center">
      <h1 className="text-3xl font-bold text-navy md:text-4xl">{title}</h1>

      {subtitle && <p className="mt-3 text-ink">{subtitle}</p>}
    </section>
  );
}