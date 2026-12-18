import "./resume.css";
import Viewer from "./client-viewer";
import Link from "next/link";
import { profile } from "../site-data";

export const metadata = { title: "Résumé" };

export default function ResumePage() {
  return (
    <main id="main" className="resume">
      <nav aria-label="Résumé">
        <Link href="/">← Portfolio</Link>
        <h1>Résumé</h1>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer">
          Open PDF ↗
        </a>
      </nav>
      <Viewer />
    </main>
  );
}
