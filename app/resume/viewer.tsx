"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { profile } from "../site-data";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url,
).toString();

export default function Viewer() {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(() => Math.min(900, Math.floor(window.innerWidth * 0.96)));
  const [pages, setPages] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="resume-sheets" ref={container}>
      <Document file={profile.resume} onLoadSuccess={({ numPages }) => setPages(numPages)}
        loading="Loading résumé…" error={<a href={profile.resume}>View the original PDF</a>}>
        {width > 0 && Array.from({ length: pages }, (_, index) => (
          <Page key={index} pageNumber={index + 1} width={width}
            devicePixelRatio={Math.max(2, window.devicePixelRatio)} />
        ))}
      </Document>
    </div>
  );
}
