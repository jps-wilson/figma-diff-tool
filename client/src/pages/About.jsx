import { API_BASE } from "../api";
import "./About.css";
import PageShell from "../components/PageShell";

const AUDIENCE = [
  "Studio teams working collaboratively across shared Figmal files",
  "Developers reviewing updated handoff files",
  "Designers tracking iteration changes between versions",
  "Teams looking for clearer visibility into design updates",
];

const STEPS = [
  {
    label: "01",
    title: "Connect Figma",
    body: "Sign in with Figma OAuth. No plugin to install, no files to export.",
  },
  {
    label: "02",
    title: "Pick two versions",
    body: "Choose any file and any two versions of it – named or not.",
  },
  {
    label: "03",
    title: "Get a real diff",
    body: "Margin compares them server-side and returns a changelog you can actually read.",
  },
];

const DETECTS = [
  { type: "added", label: "Added" },
  { type: "removed", label: "Removed" },
  { type: "resized", label: "Resized" },
  { type: "text", label: "Text content" },
  { type: "typography", label: "Typography" },
  { type: "fill", label: "Fill" },
  { type: "stroke", label: "Stroke" },
  { type: "opacity", label: "Opacity" },
  { type: "radius", label: "Corner radius" },
  { type: "visibility", label: "Visibility" },
];

const VIEWS = [
  {
    title: "Changelog",
    body: "A scannable, grouped list of every change — what happened, where, and by how much.",
  },
  {
    title: "Scrubber",
    body: "Side-by-side before/after, so you can drag between versions and watch it change.",
  },
  {
    title: "Overlay",
    body: "Both versions stacked with annotations pointing at exactly what moved.",
  },
];

function About() {
  return (
    <PageShell className='about' backTo='/' backLabel='home'>
      <section className='about-hero'>
        <h1 className='about-headline'>
          A changelog
          <br />
          for <span className='ember'>Figma files.</span>
        </h1>
        <p className='about-subhead'>
          Margin compares two versions of a Figma file and generates a real,
          human-readable diff — so you don&rsquo;t have to manually scan designs
          to see what changed.
        </p>
      </section>

      <section className='about-section'>
        <h2 className='about-section-title'>Who it&rsquo;s for</h2>
        <ul className='audience-list'>
          {AUDIENCE.map((item) => (
            <li key={item} className='audience-item'>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className='about-section'>
        <h2 className='about-section-title'>How it works</h2>
        <ol className='steps-list'>
          {STEPS.map((step) => (
            <li key={step.label} className='step-item'>
              <span className='step-label'>{step.label}</span>
              <span className='step-title'>{step.title}</span>
              <span className='step-body'>{step.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className='about-section'>
        <h2 className='about-section-title'>What it detects</h2>
        <p className='about-section-lead'>
          Every meaningful difference between two versions, down to the pixel.
        </p>
        <div className='detects-grid'>
          {DETECTS.map((item) => (
            <span
              key={item.type}
              className={`change-badge change-badge--${item.type} detects-badge`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </section>

      <section className='about-section'>
        <h2 className='about-section-title'>Three ways to view it</h2>
        <div className='views-grid'>
          {VIEWS.map((view) => (
            <div key={view.title} className='view-card'>
              <h3 className='view-title'>{view.title}</h3>
              <p className='view-body'>{view.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='about-cta-section'>
        <a className='cta-button' href={`${API_BASE}/auth/figma`}>
          <span>Connect Figma</span>
          <span className='arrow' aria-hidden='true'>
            →
          </span>
        </a>
        <p className='caption'>takes 8 seconds</p>
      </section>

      <footer className='about-footer'>
        <p className='footer-text'>© 2026 Margin. All rights reserved.</p>
      </footer>
    </PageShell>
  );
}

export default About;
