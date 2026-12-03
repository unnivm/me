import { useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Activity, Boxes, Braces, Check, ChevronRight, Cpu, Database, Github, Linkedin, Mail, Menu, Network, ShieldCheck, Workflow, X, Zap } from 'lucide-react'
import NetworkScene from './components/NetworkScene.jsx'

const projects = [
  {
    number: '01', tag: 'PERFORMANCE ENGINEERING', title: 'Spring Boot Performance Lab',
    description: 'A reproducible environment for finding the limits of a Java backend: connection pool pressure, slow queries, thread contention and JVM memory behaviour.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JFR', 'k6'], status: 'IN PROGRESS', icon: Activity,
    outcomes: ['Baseline throughput and tail latency', 'Profile CPU, allocation and lock contention', 'Publish measured before / after results'],
  },
  {
    number: '02', tag: 'EVENT-DRIVEN ARCHITECTURE', title: 'Distributed Order Processing',
    description: 'A reference architecture exploring asynchronous workflows, idempotency, eventual consistency and recovery from partial failures.',
    stack: ['Kafka', 'Spring Boot', 'Redis', 'PostgreSQL'], status: 'PLANNED', icon: Workflow,
    outcomes: ['Document saga and transaction boundaries', 'Exercise retries, duplicates and dead letters', 'Measure consumer lag and recovery behaviour'],
  },
  {
    number: '03', tag: 'OBSERVABILITY', title: 'TraceLM · LLM Telemetry',
    description: 'An application-level Java instrumentation project for observing LLM interactions, latency, prompts, responses and token usage.',
    stack: ['ByteBuddy', 'Java', 'LangChain4j', 'Quarkus'], status: 'EXISTING PROJECT', icon: Network,
    outcomes: ['Non-intrusive Java instrumentation', 'Trace and latency visibility', 'Foundation for a scalable telemetry pipeline'],
    link: 'https://github.com/unnivm/tracelm-java-agent',
  },
]

const services = [
  { icon: Activity, title: 'Backend performance audit', text: 'Find the real cause of slow APIs, rising latency, JVM pressure and database saturation.', deliver: 'Profiling · load testing · prioritized fixes' },
  { icon: Boxes, title: 'Architecture assessment', text: 'Review service boundaries, data flows, failure modes and scalability risks before they become expensive.', deliver: 'Architecture review · risk register · roadmap' },
  { icon: Network, title: 'Distributed systems design', text: 'Design practical event-driven systems with clear consistency, resilience and operational trade-offs.', deliver: 'Target architecture · ADRs · implementation plan' },
]

const principles = [
  ['Measure before optimizing', 'Start with evidence: workload, latency distribution, saturation and traces.'],
  ['Design for partial failure', 'Timeouts, retries, idempotency and backpressure are architectural concerns.'],
  ['Make trade-offs explicit', 'Consistency, availability, cost and complexity must be discussed—not hidden.'],
]

function SectionLabel({ children }) { return <div className="section-label"><span />{children}</div> }
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState('')
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="noise" />
      <header className="topbar">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span> SYSTEMS<span className="brand-muted"> / ARCHITECTURE</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['Work', 'Services', 'Approach', 'About'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> AVAILABLE FOR SELECT CONSULTING & ENGINEERING ROLES</div>
            <p className="eyebrow">JAVA · DISTRIBUTED SYSTEMS · PERFORMANCE</p>
            <h1>Make systems<br /><span className="gradient-text">scale with intent.</span></h1>
            <p className="hero-lede">I help engineering teams understand what's slowing their systems down, remove throughput bottlenecks, and design architectures that stay reliable as they grow.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Discuss a challenge <ArrowRight size={16} /></a>
            </div>
            <div className="hero-proof"><div><strong>10+</strong><span>YEARS IN SOFTWARE<br />ENGINEERING*</span></div><i /><div><strong>JVM</strong><span>PERFORMANCE &<br />BACKEND SYSTEMS</span></div><i /><div><strong>01</strong><span>ENGINEERING<br />MINDSET: MEASURE</span></div></div>
            <p className="micro-note">*Update this experience figure to match your verified professional timeline.</p>
          </div>
          <div className="hero-visual"><div className="visual-glow" /><NetworkScene /><div className="orbit-label orbit-top"><span className="tiny-dot mint" /> DISTRIBUTED</div><div className="orbit-label orbit-bottom"><span className="tiny-dot violet" /> OBSERVABLE BY DESIGN</div><div className="visual-index">FIG. 01 <span>CONNECTED SYSTEMS</span></div></div>
          <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
        </section>

        <section className="signal-strip"><div className="signal-inner"><span>ARCHITECTURE</span><b>✳</b><span>THROUGHPUT</span><b>✳</b><span>RELIABILITY</span><b>✳</b><span>OBSERVABILITY</span><b>✳</b><span>JAVA ECOSYSTEM</span></div></section>

        <section className="section-wrap section-block" id="work">
          <div className="section-heading"><div><SectionLabel>01 / SELECTED WORK</SectionLabel><h2>Engineering work.<br /><span className="muted-heading">Not just technology lists.</span></h2></div><p className="section-intro">A growing body of practical work focused on the problems behind scalable backend systems. Project status is stated transparently.</p></div>
          <div className="project-list">
            {projects.map((p) => {
              const Icon = p.icon
              return <article className="project-card" key={p.number}>
                <div className="project-top"><span className="project-number">/{p.number}</span><span className="project-tag">{p.tag}</span><span className="project-status">{p.status}</span></div>
                <div className="project-main"><div className="project-icon"><Icon size={26} strokeWidth={1.4} /></div><div className="project-content"><h3>{p.title}</h3><p>{p.description}</p><div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div></div><button className="expand-button" onClick={() => setExpanded(expanded === p.number ? '' : p.number)} aria-label={`Toggle details for ${p.title}`}><ArrowUpRight size={20} /></button></div>
                {expanded === p.number && <div className="project-details"><strong>WHAT THIS WORK DEMONSTRATES</strong><ul>{p.outcomes.map(o => <li key={o}><Check size={14} />{o}</li>)}</ul>{p.link && <a href={p.link} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={14}/></a>}</div>}
              </article>
            })}
          </div>
          <p className="honesty-note"><span className="tiny-dot mint" /> Portfolio status is intentionally transparent: planned experiments are not presented as completed client results.</p>
        </section>

        <section className="services-section" id="services"><div className="section-wrap section-block"><div className="section-heading"><div><SectionLabel>02 / HOW I CAN HELP</SectionLabel><h2>Turn complexity<br /><span className="muted-heading">into a clear plan.</span></h2></div><p className="section-intro">Focused engagements for teams that need experienced engineering judgment—not another generic technology implementation.</p></div><div className="service-grid">{services.map((s, i) => { const Icon = s.icon; return <article className="service-card" key={s.title}><div className="service-number">0{i + 1}</div><Icon className="service-icon" size={25} strokeWidth={1.4}/><h3>{s.title}</h3><p>{s.text}</p><div className="service-deliver"><span>DELIVERABLES</span>{s.deliver}</div></article> })}</div></div></section>

        <section className="section-wrap section-block" id="approach"><div className="section-heading"><div><SectionLabel>03 / ENGINEERING APPROACH</SectionLabel><h2>Decisions backed<br /><span className="muted-heading">by evidence.</span></h2></div><p className="section-intro">Good architecture is not about choosing the newest tool. It's about understanding the workload, constraints and failure modes—and making trade-offs visible.</p></div><div className="approach-layout"><div className="approach-visual"><div className="approach-ring ring-a"/><div className="approach-ring ring-b"/><div className="approach-core"><Cpu size={35}/><span>THE<br/>SYSTEM</span></div><div className="approach-node node-a">LATENCY</div><div className="approach-node node-b">CAPACITY</div><div className="approach-node node-c">FAILURE</div><div className="approach-node node-d">COST</div></div><div className="principles">{principles.map(([title, text], i) => <div className="principle" key={title}><span className="principle-index">0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div><ChevronRight size={17}/></div>)}</div></div></section>

        <section className="about-section" id="about"><div className="section-wrap section-block about-grid"><div><SectionLabel>04 / ABOUT</SectionLabel><h2>Pragmatic by design.<br /><span className="muted-heading">Curious by default.</span></h2></div><div className="about-copy"><p className="about-lede">I'm a Java-focused software engineer building toward architecture and performance consulting—working at the intersection of backend engineering, distributed systems and observability.</p><p>My current technical focus includes Spring Boot, JVM behaviour, PostgreSQL, event-driven systems and instrumentation. I value clear reasoning, reproducible experiments and architecture decisions that teams can operate confidently.</p><div className="expertise-grid"><div><Braces/><span>JAVA & JVM</span></div><div><Database/><span>DATA SYSTEMS</span></div><div><Network/><span>DISTRIBUTED SYSTEMS</span></div><div><ShieldCheck/><span>RELIABILITY</span></div><div><Zap/><span>PERFORMANCE</span></div><div><Workflow/><span>OBSERVABILITY</span></div></div></div></div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><SectionLabel>05 / START A CONVERSATION</SectionLabel><h2>Have a system<br />that needs to <span className="gradient-text">scale?</span></h2><p>Tell me what you're building, where it hurts, and what better looks like. We can start with a focused technical conversation.</p></div><div className="contact-card"><span className="contact-card-label">OPEN TO</span><strong>Architecture consulting<br/>Performance engineering<br/>Senior / Staff engineering roles</strong><a className="contact-link" href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com <ArrowUpRight size={16}/></a><div className="social-links"><a href="https://github.com/unnivm" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/YOUR-LINKEDIN/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div></div></div></section>
      </main>
      <footer className="footer"><a href="#home" className="brand"><span className="brand-mark">S<span>.</span></span><span>SYSTEMS / ARCHITECTURE</span></a><span>BUILT AROUND CLARITY, MEASURED IN RESULTS.</span><a href="mailto:YOUR_EMAIL@example.com"><Mail size={14}/> GET IN TOUCH</a></footer>
    </div>
  )
}

export default App
