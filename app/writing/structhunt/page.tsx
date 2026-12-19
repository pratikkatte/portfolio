import { articleMetadata } from "../article-metadata";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "../../components";

const subtitle =
  "A Hackathon-winning project to build a tool to help researchers in structural biology to find the structure of a protein.";

export const metadata = articleMetadata({
  slug: "structhunt",
  title: "StructHunt",
  description: subtitle,
});

export default function StructHuntArticle() {
  return (
    <main id="main" tabIndex={-1} className="section-shell article-shell">
      <article className="writing-article">
        <header className="article-header">
          <p className="article-kicker">Structural biology / Project notes</p>
          <h1>StructHunt</h1>
          <p className="article-dek">{subtitle}</p>
        </header>

        <div className="article-body">
          <p>
            At the QBI Hackathon at UCSF, 2023, our team built something we’ve
            been wishing existed for a while: a way to automatically track
            biomolecular structures mentioned in preprints and surface them to
            the RCSB Protein Data Bank (PDB). In just 36 hours, we launched a
            fully working prototype — and it won us first place 🏆.
          </p>

          <h2>Why We Built StructHunt</h2>
          <p>
            Structural biology data is the backbone of modern life sciences.
            The success of AlphaFold2 and the urgency of the COVID-19 pandemic
            showed us how critical fast access to structural data is — whether
            for basic science or drug development.
          </p>
          <p>
            But there’s a bottleneck: preprints on bioRxiv and medRxiv often
            describe integrative biomolecular structures that don’t get
            deposited into the PDB or PDB-Dev archive right away. That lag
            slows down discovery. StructHunt is designed to close that gap.
          </p>

          <h2>How it works</h2>
          <p>
            StructHunt is designed as a cloud-native, LLM-driven workflow that
            turns fresh preprints into actionable insights for the structural
            biology community. New papers from bioRxiv and medRxiv are
            automatically ingested and converted into vector embeddings using
            LLM-based representations. These embeddings are stored in Lantern,
            a scalable vector database, and searched with FAISS retrieval to
            rapidly isolate passages that mention integrative biomolecular
            structures.
          </p>
          <p>
            The retrieved text is then processed by ChatGPT-4.0, which
            extracts metadata, identifies structural details, and generates
            concise, human-readable summaries. These outputs flow into Google
            Docs for collaborative review and are distributed through automated
            email notifications to the RCSB PDB biocuration team, enabling
            faster prioritization of new findings. The entire system is hosted
            on AWS, giving us scalability, reliability, and a clear path to
            production-level deployment.
          </p>
          <p>
            <strong>
              StructHunt started as a 36-hour sprint, but it points toward a
              bigger vision: AI-driven infrastructure that keeps scientific
              data as fresh as the discoveries themselves.
            </strong>
          </p>
          <figure>
            <Image
              src="/images/structhunt_team.jpg"
              width={799}
              height={533}
              style={{ width: "100%", height: "auto" }}
              alt="Six StructHunt team members posing with their award"
            />
            <figcaption className="article-meta">
              StructHunt team at the QBI Hackathon at UCSF, 2023.
            </figcaption>
          </figure>
        </div>

        <footer className="article-footer">
          <ExternalLink href="https://github.com/aozalevsky/structhunt">
            GitHub repo ↗
          </ExternalLink>
          <Link href="/writing">Back to writing</Link>
        </footer>
      </article>
    </main>
  );
}
