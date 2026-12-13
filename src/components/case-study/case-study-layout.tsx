import type { ReactNode } from "react";
import Link from "next/link";
import { BackToTop } from "./back-to-top";
import { ContentsNav, type ContentsSection } from "./contents-nav";
import { ExpandableImage, type CaseStudyImage } from "./expandable-image";
import "./case-study.css";

type Props = {
  title: string;
  lead: string;
  intro: ReactNode;
  highlights: [string, string][];
  image: CaseStudyImage;
  imageLabel: string;
  metadata: [string, ReactNode][];
  sections: ContentsSection[];
  children: ReactNode;
};

export function CaseStudyLayout({
  title, lead, intro, highlights, image, imageLabel, metadata, sections, children,
}: Props) {
  return (
    <div className="case-layout" id="case-top" tabIndex={-1}>
      <article className="case-article">
        <section id="overview" className="case-overview" aria-labelledby="case-title">
          <Link href="/" className="case-back">Back</Link>
          <h1 id="case-title">{title}</h1>
          <p className="case-lead">{lead}</p>
          {intro}
          <h2 className="case-small-heading">Project Highlights</h2>
          <dl className="case-highlights">
            {highlights.map(([number, label]) => (
              <div key={label}><dt>{label}</dt><dd>{number}</dd></div>
            ))}
          </dl>
          <ExpandableImage image={image} label={imageLabel} priority />
          <dl className="case-metadata">
            {metadata.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>
        <div className="case-body">{children}</div>
      </article>
      <ContentsNav sections={sections} />
      <BackToTop />
    </div>
  );
}
