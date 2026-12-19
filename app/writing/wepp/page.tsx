import { articleMetadata } from "../article-metadata";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "../../components";

const title = "WEPP: Wastewater Epidemiology using Phylogenetic Placement";

export const metadata = articleMetadata({
  slug: "wepp",
  title,
  description:
    "Why wastewater can provide early public-health signals, and how WEPP resolves haplotypes.",
});

export default function WeppArticle() {
  return (
    <main id="main" tabIndex={-1} className="section-shell article-shell">
      <article className="writing-article">
        <header className="article-header">
          <p className="article-kicker">Genomics / Project notes</p>
          <h1>{title}</h1>
        </header>

        <div className="article-body">
          <p>
            If the last few years have taught us anything, it’s that wastewater
            has a story to tell. During COVID-19, scientists realized that the
            stuff flowing through our pipes carries fragments of viral genomes
            shed by everyone in the community. With the right tools, that messy
            mix can give us an early warning of outbreaks — sometimes weeks
            before clinical testing catches up. That’s the idea behind
            wastewater-based epidemiology (WBE), and it’s been adopted
            everywhere from university dorms to entire cities.
          </p>
          <p>
            But here’s the catch: most existing tools only get us so far. They
            can usually tell us which lineages (like BA.5, XBB, etc.) are in a
            sample and roughly how abundant they are. That’s useful, but it’s a
            bit like knowing which family someone belongs to without knowing
            which sibling they actually are. When you’re trying to track
            outbreaks, introductions, or novel variants, lineage-level
            resolution just isn’t enough.
          </p>
          <p>
            In collaboration with the Turakhia Lab at UC San Diego, we developed
            WEPP: Wastewater Epidemiology using Phylogenetic Placements.
          </p>

          <h2>What is WEPP?</h2>
          <p>
            WEPP stands for Wastewater Epidemiology using Phylogenetic
            Placements. Instead of stopping at lineages, WEPP zooms in on
            haplotypes — the actual sequence variants floating around in a
            community. It works by placing wastewater sequencing reads onto a
            mutation-annotated phylogenetic tree (MAT) — essentially a giant
            family tree of all the clinical sequences that have ever been
            collected (plus inferred ancestors).
          </p>
          <p>
            From there, WEPP figures out which haplotypes are most likely
            present in the wastewater, estimates their abundances, and even
            highlights mutations it can’t explain (these “unaccounted alleles”
            often hint at cryptic or novel variants).
          </p>
          <p>
            And the best part? WEPP isn’t just for SARS-CoV-2. It’s designed
            to be pathogen-agnostic, and the team has already tested it on
            things like RSV and Mpox.
          </p>
          <Image
            src="/images/wepp-workflow.png"
            width={800}
            height={446}
            style={{ width: "100%", height: "auto" }}
            alt="WEPP workflow from read placement on a phylogenetic tree to estimated lineage and haplotype proportions"
          />

          <h2>Why does this matter?</h2>
          <p>
            By moving beyond lineage-level summaries, WEPP makes it possible
            to do things that older wastewater tools couldn’t. It can
            distinguish fine-grained clusters within a single lineage, helping
            reveal separate introductions or localized outbreaks that would
            otherwise be hidden. It can also flag when a new variant cluster
            shows up in a region and even point to its likely source, providing
            an early signal for public health action.
          </p>
          <p>
            On top of that, WEPP systematically surfaces unexplained
            mutations—so-called unaccounted alleles—that often mark the
            presence of cryptic or emerging variants. And because it’s not
            limited to SARS-CoV-2, WEPP extends these capabilities to pathogens
            like RSV, Mpox, and influenza, where clinical sequencing data are
            often scarce.
          </p>

          <h2>A dashboard for exploration</h2>
          <p>
            Another neat part of WEPP is its interactive dashboard. It’s not
            just a black-box pipeline — you can actually visualize:
          </p>
          <ul style={{ listStyle: "disc", paddingLeft: "1.5em", marginBottom: 24 }}>
            <li>Haplotypes detected in your sample on the global phylogeny</li>
            <li>Their estimated abundances and lineage assignments</li>
            <li>Read-to-haplotype mappings</li>
            <li>The mysterious unaccounted alleles</li>
          </ul>
          <p>
            It’s built on top of Taxonium, but built specifically for
            wastewater data. The public health teams don’t just get summary
            stats — they can actually dig into the details and interpret
            what’s going on.
          </p>
          <Image
            src="/images/wepp-dashboard.png"
            width={812}
            height={576}
            style={{ width: "100%", height: "auto", marginBottom: 24 }}
            alt="WEPP dashboard showing the phylogeny, unaccounted alleles, individual reads and selected haplotypes"
          />
          <p>
            Wastewater is one of the most promising tools we have for
            post-pandemic pathogen surveillance, especially as clinical
            sequencing efforts taper off. With WEPP, we now have a way to use
            that signal at near-haplotype resolution, not just lineages. That
            opens up possibilities for faster detection, finer-scale tracking,
            and broader pathogen coverage.
          </p>
        </div>

        <footer className="article-footer">
          <ExternalLink href="https://turakhia.ucsd.edu/WEPP/">
            WEPP project website ↗
          </ExternalLink>
          <Link href="/writing">Back to writing</Link>
        </footer>
      </article>
    </main>
  );
}
