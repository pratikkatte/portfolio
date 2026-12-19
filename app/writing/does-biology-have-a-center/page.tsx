import Image from "next/image";
import { articleMetadata } from "../article-metadata";
import Link from "next/link";

const title = "Does Biology Have a Center?";
const subtitle = "Rethinking the gene-centric view of life.";

const banner = {
  url: "/biology-center.jpg",
  width: 1536,
  height: 1024,
  alt: "A scientist wonders whether DNA is the center of life, comparing the solar system with DNA, cells, tissues, a heart and a butterfly.",
};

export const metadata = articleMetadata({
  slug: "does-biology-have-a-center",
  title,
  description: subtitle,
  image: banner,
});

export default function BiologyArticle() {
  return (
    <main id="main" tabIndex={-1} className="section-shell article-shell">
      <article className="writing-article">
        <header className="article-header">
          <p className="article-kicker">Biology / Essay</p>
          <h1>{title}</h1>
          <p><em>{subtitle}</em></p>
          <Image
            src={banner.url}
            alt={banner.alt}
            width={banner.width}
            height={banner.height}
            className="mt-6 h-auto w-full"
            sizes="(max-width: 800px) 100vw, 800px"
            preload
          />
        </header>

        <div className="article-body">
          <p style={{ fontSize: "14px" }}><em>(This is an ongoing and ever-evolving blog. I’ll keep coming back to it as I read more, discuss these ideas with others, and perhaps question some of my own assumptions along the way. If you have thoughts, disagree with something, or have something interesting for me to read, feel free to reach out. I’d love to discuss.)</em></p>

          <p>I find it fascinating how certain patterns we observe in the macroscopic world seem to appear in the microscopic world. The Earth and other planets orbit the Sun. At an atomic level, electrons occupy orbitals around a nucleus composed of protons and neutrons. At a cellular level, we often perceive the nucleus as the central component of the cell. Although these systems operate at vastly different scales and through different mechanisms, there are some common principles underlying their organization.</p>

          <h2>No Privileged Center</h2>
          <p>Looking at our understanding of the universe so far, there is no privileged center of the universe. Neither the Earth nor the Sun. For centuries, we looked at the sky and the stars, observed them moving, and thought the Earth was the center, partly because we could only observe things from the Earth’s perspective. Then Copernicus proposed that the Earth revolved around the Sun. Galileo, through his telescope, observed Jupiter and its moons, providing evidence that not everything revolved around the Earth. The Sun was instead at the center of our planetary system. Over time, we discovered that the Sun was just one of countless stars and that it was not at the center of the universe either. We have more or less come to the conclusion that no particular location in the universe can be considered its center.<sup><a id="ref-1" href="#note-1" aria-label="Footnote 1">1</a></sup></p>

          <p>The Earth and the moon orbit around each other due to their mutual gravitational pull. Newton’s laws of motion and Einstein’s theory of relativity demonstrate how our measurements of physical phenomena, including motion, space, and time, can depend on our frame of reference.</p>

          <h2>Is the Gene at the Center?</h2>
          <p>We have gained a great understanding of the macroscopic world and its physics. But I wonder if we could extend some of the same principles to our understanding of biology. Historically, much of molecular biology has been influenced by a gene-centric view of life, in which DNA is often regarded as the instruction manual for life. But does this necessarily mean that genes are at the center of biological processes? Perhaps another question arises: should we approach biology in the same way we approach physics and chemistry?<sup><a id="ref-2" href="#note-2" aria-label="Footnote 2">2</a></sup></p>

          <p>To avoid being misunderstood here, I’m not questioning the importance of genes in biological processes. Protein-coding genes are indeed transcribed into RNA, which is then translated into proteins. We have achieved breakthroughs in understanding and treating diseases through our understanding of these molecular processes.</p>

          <h2>Same DNA, Different Outcomes</h2>
          <p>The question that bothers me the most is how organisms with genomes that are so similar in their nucleotide sequences, such as a butterfly and a caterpillar, or humans and mice, can look and behave so differently. How do cells that essentially have the same DNA behave differently across organs?</p>

          <p>One could say that we already have answers to these questions – genes are expressed differently, leading to different functions. But how does something that appears to work in the same way at the molecular level, with the same DNA sequence, function differently at the organ level?</p>

          <h2>Have We Reduced Life Too Far?</h2>
          <p>I’m wondering if, over the last century, we have dug so deep into reductionism that we have neglected to look at different levels and scales to understand the system as a whole.</p>

          <p>I also wonder whether, just as the Earth and the Moon influence each other through their mutual gravitational pull, there are similar reciprocal interactions in biology across different levels of organization, beyond DNA and gene expression alone, that result in tissues and organs forming and functioning in the way they do.</p>

          <h2>Footnotes</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li id="note-1">
              <a className="underline" href="https://connect.iisc.ac.in/2025/06/the-cosmological-principle/">The Cosmological Principle</a>{" "}
              <a href="#ref-1" aria-label="Back to reference 1">↩</a>
            </li>
            <li id="note-2">
              Schrödinger, E. (1944). <cite>What Is Life? The Physical Aspect of the Living Cell.</cite> Cambridge University Press.{" "}
              <a href="#ref-2" aria-label="Back to reference 2">↩</a>
            </li>
          </ol>
        </div>
        <footer className="article-footer">
          <Link href="/writing">Back to writing</Link>
        </footer>
      </article>
    </main>
  );
}
