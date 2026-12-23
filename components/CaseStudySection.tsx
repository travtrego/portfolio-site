export default function CaseStudySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="editorial-case-section">
      <h2>{title}</h2>
      <div className="editorial-case-copy">{children}</div>
    </section>
  );
}
