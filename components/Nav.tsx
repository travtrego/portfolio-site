"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const projectLinks = [
  ["/agentic-pipelines", "Agentic Pipelines"],
  ["/passion-projects", "Passion Projects"],
  ["/video-games", "Video Games"],
  ["/data-science", "Data Science"],
  ["/helpful-apps", "Apps"],
  ["/coursework", "Coursework"],
  ["/coming-soon", "Coming Soon"],
];
const personalLinks = [["/philosophy","Philosophy"], ["/lifting-prs","Lifting PRs"], ["/vacation-videos","Vacation Videos"]];
export default function Nav() {
  const pathname = usePathname();
  const [projects, setProjects] = useState(false);
  const [mobile, setMobile] = useState(false);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => { setProjects(false); setMobile(false); }, [pathname]);
  useEffect(() => {
    const outside = (event: MouseEvent) => { if (!nav.current?.contains(event.target as Node)) { setProjects(false); setMobile(false); } };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") {setProjects(false);setMobile(false);} };
    document.addEventListener("mousedown", outside); document.addEventListener("keydown",escape);
    return () => { document.removeEventListener("mousedown",outside); document.removeEventListener("keydown",escape); };
  }, []);
  const link = ([href,label]: string[]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => {setMobile(false);setProjects(false);}}>{label}</Link>;
  return (
    <header className="site-header" ref={nav}>
      <div className="site-shell header-inner">
        <Link className="wordmark" href="/"><span className="wordmark-symbol" aria-hidden>W.</span><span>Walrus <span className="wordmark-light">Productions</span></span></Link>
        <button className="nav-mobile-toggle" aria-expanded={mobile} aria-controls="primary-navigation" onClick={() => setMobile(!mobile)}><span aria-hidden>{mobile ? "×" : "☰"}</span><span>{mobile ? "Close" : "Menu"}</span></button>
        <nav className={`primary-nav ${mobile ? "is-open" : ""}`} id="primary-navigation" aria-label="Main navigation">
          <div className="nav-projects">
            <button className="nav-text-button" aria-expanded={projects} aria-controls="projects-dropdown" onClick={() => setProjects(!projects)}>Projects <span aria-hidden>{projects ? "−" : "+"}</span></button>
            {projects && <div className="project-dropdown" id="projects-dropdown">{projectLinks.map(link)}</div>}
          </div>
          {personalLinks.map(link)}
          <Link href="/#about" onClick={() => setMobile(false)}>About</Link>
        </nav>
      </div>
    </header>
  );
}
