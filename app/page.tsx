import Image from "next/image";
import Link from "next/link";
import PhotoStrip from "@/components/PhotoStrip";
import { site } from "@/lib/content";
import { projectCategories } from "@/lib/project-routing";

export default function Home() {
  return (
    <main className="site-shell home-main">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">AI / Data / Machine Learning · Travis Sherman Trego</p>
          <h1>From ideas to<br />working systems.</h1>
          <p className="hero-intro">I build practical applications with AI, data science and software — learning through implementation, evidence and iteration. A few required AI training courses at work turned into teaching myself Python, web development, and automation.</p>
          <div className="hero-actions"><Link href="#work" className="primary-action">Explore my work <span aria-hidden>↓</span></Link><Link href="#about" className="text-link">About Travis <span aria-hidden>→</span></Link></div>
        </div>
        <div className="hero-art"><Image src="/hero/walrus.jpg" alt="A walrus working on a laptop on a rocky beach, waterfall behind him" fill priority sizes="(max-width: 800px) 100vw, 45vw" className="object-cover" /></div>
      </section>
      <section id="work" className="home-section">
        <header className="section-heading"><p className="eyebrow">01 / Portfolio</p><h2>Explore my work</h2><p>Applications, experiments and ongoing learning across seven disciplines.</p></header>
        <div className="discipline-grid">{projectCategories.map((category, index) => <Link key={category.href} href={category.href} className={`discipline-tile discipline-${index}`} style={{ "--category-accent": category.accent } as React.CSSProperties}>
          <span className="eyebrow">{String(index + 1).padStart(2,"0")} / {category.projects.length} projects</span>
          <div className="discipline-art" aria-hidden><span></span><span></span><span></span></div>
          <strong>{category.title}</strong><p>{category.description}</p><span className="discipline-arrow" aria-hidden>↗</span>
        </Link>)}</div>
      </section>
      <section className="home-section" id="about">
        <div className="about-grid"><header className="section-heading"><p className="eyebrow">02 / Beyond work</p><h2>The person behind the projects.</h2></header><div><div className="about-copy"><p>{site.name} — Navy veteran, tax accountant, husband and dog dad.</p>{site.bio.map((paragraph,i) => <p key={i}>{paragraph}</p>)}</div><div className="personal-links"><Link href="/philosophy">Philosophy <span aria-hidden>↗</span></Link><Link href="/lifting-prs">Lifting PRs <span aria-hidden>↗</span></Link><Link href="/vacation-videos">Vacation videos <span aria-hidden>↗</span></Link></div><PhotoStrip photos={site.photos} accent="var(--accent)" /></div></div>
      </section>
    </main>
  );
}
