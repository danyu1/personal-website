"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Github, Mail, Menu, X, ChevronDown } from "lucide-react";
import WorkVisual from "@/components/portfolio/WorkVisuals";
import ArchitectureDiagram from "@/components/portfolio/ArchitectureDiagram";
import { works, type Work, type Category } from "@/components/portfolio/work-data";

const filters = ["All", "Research", "Vision", "Systems", "Data"] as const;
const experiences = [
 {company:"SkinIO",role:"Machine Learning Researcher",date:"Oct 2026 – present",text:"Vision-language models, localized image-quality feedback, on-device feasibility.",work:"skinio"},
 {company:"UChicago · Geophysical Sciences",role:"Deep Learning Researcher",date:"2024–2026",text:"Generative models for stochastic systems, rare events and scientific ML.",work:"climate"},
 {company:"PopID / PayPal",role:"Machine Learning Engineering Intern",date:"Summer 2026",text:"Depth sensing, surface geometry, recognition and evaluation.",work:"popid"},
 {company:"XLab",role:"Machine Learning Research Fellow",date:"Oct–Dec 2025",text:"Computer vision and geospatial data pipelines for AI infrastructure research.",work:"xlab"},
 {company:"Oracle Trading",role:"Software Engineer & Research Analyst",date:"2026 – present",text:"Probability, event-market research and time-series analysis. Club AUM grew from $100K to $220K (member-reported).",work:"oracle"},
];
const marks:Record<string,{src:string;name:string}>={
 climate:{src:"/images/portfolio/brands/dark-v2/geosci.webp",name:"UChicago Geophysical Sciences"},
 rendering:{src:"/images/portfolio/brands/dark-v2/uchicago.webp",name:"University of Chicago"},
 popid:{src:"/images/portfolio/brands/dark-v2/popid.webp",name:"PopID"},
 skinio:{src:"/images/portfolio/brands/dark-v2/skinio.webp",name:"SkinIO"},
 xlab:{src:"/images/portfolio/brands/dark-v2/xlab.webp",name:"XLab"},
 prior:{src:"/prior-systems-logo.svg",name:"Prior Systems"},
 flightphase:{src:"/images/portfolio/brands/dark-v2/flightphase.webp",name:"FlightPhase"},
 git:{src:"/images/portfolio/brands/dark-v2/uchicago.webp",name:"University of Chicago"},
 allocator:{src:"/images/portfolio/brands/dark-v2/uchicago.webp",name:"University of Chicago"},
 shell:{src:"/images/portfolio/brands/dark-v2/uchicago.webp",name:"University of Chicago"},
 combine:{src:"/images/portfolio/brands/dark-v2/uchicago.webp",name:"University of Chicago"},
 oracle:{src:"/images/portfolio/brands/dark-v2/oracle.webp",name:"Oracle Trading"},
 bridgewater:{src:"/images/portfolio/brands/dark-v2/bridgewater.webp",name:"Bridgewater"},
 education:{src:"/images/portfolio/brands/dark-v2/uchicago.webp",name:"University of Chicago"},
 polsky:{src:"/images/portfolio/brands/dark-v2/polsky-seal.webp",name:"Polsky Center"},
 quad:{src:"/images/portfolio/brands/dark-v2/quad-seal.webp",name:"Quad Scholars"},
 agu:{src:"/images/portfolio/brands/dark-v2/agu.webp",name:"AGU"},
 aspen:{src:"/images/portfolio/brands/dark-v2/aspen.webp",name:"Aspen Ideas Climate"}
};
function BrandMark({id,small=false}:{id:string;small?:boolean}){
 const mark=marks[id];
 if(!mark)return null;
 const displayMarks=id==="popid"?[mark,{src:"/images/portfolio/brands/dark-v2/paypal.webp",name:"PayPal"}]:[mark];
 return <span className={`brand-tile${small?" small":""}${displayMarks.length>1?" dual":""}`} data-brand={id}>{displayMarks.map(m=><Image key={m.name} src={m.src} alt={m.name+" mark"} width={192} height={128} style={{objectFit:"contain"}}/>)}</span>;
}
function ExternalLink({href,children}:{href:string;children:React.ReactNode}){
 return href.startsWith("/")?<Link href={href} className="work-link">{children}<ArrowRight size={14}/></Link>:<a href={href} target="_blank" rel="noreferrer" className="work-link">{children}<ArrowUpRight size={14}/></a>;
}
function Heading({title,description}:{title:string;description?:string}) {return <div className="section-title"><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
function WorkCard({work}:{work:Work}){
 return <article className={`work-card ${work.visual==="none"?"text-only":""}`} id={work.id}>
   <div className="work-copy">
    <div className="work-meta"><span>{work.category} · {work.role}</span><time>{work.year}</time></div>
    <div className="work-heading"><BrandMark id={work.id}/><div><h3>{work.title}</h3><p className="work-subtitle">{work.subtitle}</p></div></div><p className="work-headline">{work.headline}</p>
    {work.metrics&&<dl className="card-metrics">{work.metrics.map(m=><div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>}
    <details className="work-details"><summary>Project details <ChevronDown size={16}/></summary><div>{work.detail.map((p,i)=><p key={i}>{p}</p>)}</div></details>
    <p className="stack-list">{work.stack.join(" · ")}</p>
    {work.links&&<div className="work-links">{work.links.map(l=><ExternalLink key={l.href} href={l.href}>{l.label}</ExternalLink>)}</div>}
   </div>
   {work.visual!=="none"&&<div className="work-evidence"><WorkVisual kind={work.visual}/>{work.evidence&&<p className="evidence-note">{work.evidence}</p>}</div>}
   <ArchitectureDiagram id={work.id}/>
 </article>;
}
export default function Portfolio(){
 const [filter,setFilter]=useState<Category|"All">("All"),[mobile,setMobile]=useState(false);
 const filtered=filter==="All"?works:works.filter(w=>w.category===filter);
 const navigateWork=(id:string)=>{setFilter("All");setMobile(false);requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})))};
 return <div className="portfolio">
   <a href="#main-content" className="skip-link">Skip to main content</a>
   <header className="portfolio-header"><div className="site-shell nav-inner"><a href="#top" className="brand">Daniel Hernandez</a>
    <nav className={mobile?"portfolio-nav open":"portfolio-nav"} aria-label="Main navigation">
      {["Work","Experience","Research","About"].map(label=><a onClick={()=>setMobile(false)} href={"#"+label.toLowerCase()} key={label}>{label}</a>)}
      <a href="mailto:danielhernandez@uchicago.edu">Contact <ArrowUpRight size={13}/></a>
    </nav>
    <button className="mobile-toggle" onClick={()=>setMobile(!mobile)} aria-label={mobile?"Close navigation":"Open navigation"} aria-expanded={mobile}>{mobile?<X size={21}/>:<Menu size={21}/>}</button>
   </div></header>
   <main id="main-content">
   <section id="top" className="hero site-shell">
      <div className="hero-content">
        <p className="hero-overline">University of Chicago · Computer Science</p>
        <h1>Hi, I’m Danny.</h1>
        <p className="intro-copy">I’m a third-year student in UChicago’s combined B.S./M.S. program in computer science. My work spans scientific machine learning, numerical computing, and computer vision.</p>
        <p className="hero-secondary">Currently doing machine learning research at SkinIO. I’m also a varsity triple jumper at UChicago.</p>
        <div className="hero-actions"><a className="primary-action" href="#work">Selected work <ArrowRight size={16}/></a><ExternalLink href="https://doi.org/10.1029/2026JH001387">Published paper</ExternalLink><ExternalLink href="https://github.com/danyu1"><Github size={16}/> GitHub</ExternalLink></div>
      </div>
      <div className="hero-portrait"><Image src="/images/portfolio/portrait-dec2026.webp" fill priority sizes="(max-width: 760px) 160px, 220px" alt="Portrait of Danny Hernandez" style={{objectFit:"cover",objectPosition:"center"}}/></div>
   </section>
   <section id="work" className="site-shell portfolio-section">
    <Heading title="Selected work" description="Research, engineering, and projects from my time at UChicago."/>
    <div className="filter-row"><div className="filter-tabs" role="group" aria-label="Filter projects">{filters.map(f=><button key={f} type="button" className={filter===f?"filter-button active":"filter-button"} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><span aria-live="polite" className="filter-count">{filtered.length} projects</span></div>
    <div className="work-grid">{filtered.map(w=><WorkCard key={w.id} work={w}/>)}</div>
   </section>
   <section id="experience" className="site-shell portfolio-section">
    <Heading title="Experience"/>
    <div className="experience-list">{experiences.map(e=><article className="experience-row" key={e.company}><BrandMark id={e.work}/><div className="experience-main"><h3>{e.company}</h3><p className="experience-role">{e.role}</p><p>{e.text}</p></div><div className="experience-side"><span>{e.date}</span><button onClick={()=>navigateWork(e.work)} type="button" className="work-link">View work <ArrowUpRight size={14}/></button></div></article>)}</div>
   </section>
   <section id="research" className="site-shell portfolio-section">
    <Heading title="Publication & presentations"/>
    <article className="publication"><div className="publication-copy"><p className="work-meta">2026 · Co-first author</p><h3>AI Emulation of Stochastic Sudden Stratospheric Warming With Interpretable Latent Structure</h3><p>JGR: Machine Learning and Computation</p><p>C. Daniel Boscu*, Daniel Hernandez*, Fabio Alvarez Ventura*, Justin Finkel, Ashesh Chattopadhyay, Pedram Hassanzadeh, Dorian S. Abbot. <span>*Equal contribution.</span></p><div className="work-links"><ExternalLink href="https://doi.org/10.1029/2026JH001387">Read publication</ExternalLink><ExternalLink href="https://arxiv.org/abs/2610.02069">Preprint</ExternalLink></div></div><div className="publication-image"><Image src="/images/portfolio/agu-poster.webp" fill sizes="(max-width: 760px) 90vw, 400px" alt="Original research poster on the stochastic climate emulator" style={{objectFit:"contain"}}/></div></article>
    <div className="research-gallery">
      <figure><div className="research-photo"><Image src="/images/portfolio/agu-presenting.webp" fill sizes="(max-width: 760px) 90vw, 480px" alt="Presenting research at the AGU Fall Meeting"/></div><figcaption><BrandMark id="agu" small/>AGU Fall Meeting · New Orleans, 2025</figcaption></figure>
      <figure><div className="research-photo"><Image src="/images/portfolio/aspen-panel.webp" fill sizes="(max-width: 760px) 90vw, 480px" alt="Panel discussion at Aspen Ideas Climate Chicago"/></div><figcaption><BrandMark id="aspen" small/>Aspen Ideas: Climate · Chicago, 2025</figcaption></figure>
    </div>
    <p className="research-note">Other oral presentations: UChicago Undergraduate Research Symposium (2025) and Phoenix STEM Scholars research conference (2026).</p>
   </section>
   <section id="about" className="site-shell portfolio-section">
    <Heading title="About"/>
    <div className="about-grid">
      <article><div className="about-heading"><BrandMark id="education" small/><h3>Education</h3></div><p>University of Chicago · Computer Science<br/>Minor in Data Science · Expected June 2028</p><p>Polsky Research Fellow, Quad Research Scholar, Phoenix STEM Scholar.</p><div className="fellowship-marks"><BrandMark id="polsky" small/><BrandMark id="quad" small/></div></article>
      <article className="track-profile"><div className="track-headshot"><Image src="/images/portfolio/athlete-headshot.webp" alt="Daniel Hernandez wearing his UChicago track uniform" fill sizes="112px" style={{objectFit:"cover"}}/></div><div className="track-copy"><h3>Track & field</h3><p>UChicago varsity triple jumper. Ranked 14th nationally in NCAA Division III in December 2026.</p><div className="work-links"><ExternalLink href="https://www.athletic.net/athlete/19504206/track-and-field/all">Athletic.net profile</ExternalLink><ExternalLink href="https://athletics.uchicago.edu/sports/mens-track-and-field/roster/daniel-hernandez/11060">UChicago roster</ExternalLink></div></div></article>
      <article className="about-personal"><div className="paco-photo"><Image src="/images/portfolio/paco.webp" alt="Paco, Danny’s dog" fill sizes="100px" style={{objectFit:"cover"}}/></div><div><h3>Outside school</h3><p>I play chess, geoguessr, poker and love my dog Paco.</p></div></article>
    </div>
   </section>
   </main>
   <footer className="portfolio-footer site-shell"><small>© 2026 Daniel Hernandez</small><div className="footer-links"><a href="mailto:danielhernandez@uchicago.edu"><Mail size={15}/> Email</a><a href="https://github.com/danyu1" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href="#top">Back to top ↑</a></div></footer>
 </div>
}
