import LineageTree from "./lineage-tree";
import { ContactLink } from "./components";
import { profile } from "./site-data";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="section-shell home">
      <section className="home-intro" aria-labelledby="about-title">
        <LineageTree />
        <div className="intro-copy">
          <h1 id="about-title">Pratik Katte</h1>
          <p className="intro-statement">I study evolutionary genomics and build research software.</p>
          <p className="intro-affiliation">
            Graduate student at the <a href={profile.lab} target="_blank" rel="noreferrer">Corbett-Detig Lab</a>.
          </p>
          <div className="contact-links" aria-label="Contact links">
            <ContactLink href={`mailto:${profile.email}`} icon="gmail" label="Email" />
            <ContactLink href={profile.github} icon="github" label="GitHub" />
            <ContactLink href={profile.linkedin} icon="linkedin" label="LinkedIn" />
            <ContactLink href={profile.scholar} icon="scholar" label="Google Scholar" />
          </div>
        </div>

        <div className="intro-bio">
          <Biography />
        </div>
        <div className="compact-bio">
          <button type="button" popoverTarget="biography">About me</button>
          <div id="biography" popover="auto" aria-label="About Pratik Katte">
            <Biography />
            <button type="button" popoverTarget="biography" popoverTargetAction="hide">Close</button>
          </div>
        </div>
      </section>
    </main>
  );
}

function Biography() {
  return (
    <div className="bio-content">
      <img className="intro-portrait" src="/images/pratik.jpg" alt="Pratik Katte" width="112" height="136" />
      <div>
        <p>My work spans evolutionary genomics, generative AI, and scientific visualization. I’m interested in building generative models for biological inference and making complex biological data easier to explore and use.</p>
        <p>Before my current research, I worked on clinical AI and thermal imaging tools at Niramai. I’ve also explored scientific curation with LLMs, creative coding, and a recycling startup.</p>
      </div>
    </div>
  );
}
