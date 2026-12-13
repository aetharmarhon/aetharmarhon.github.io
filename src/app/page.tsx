import type { Metadata } from "next";
import { ProjectGrid } from "@/components/home/project-grid";
import { Hero } from "@/components/home/hero";

const site = new URL("https://aetharmarhon.github.io/");
const preview = {
  url: "/images/portfolio-preview.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Aethar Marhon’s portrait beside the words “im aethar! a curious ux/ui designer”",
};

export const metadata: Metadata = {
  metadataBase: site,
  openGraph: {
    type: "website",
    url: "/",
    title: "Aethar Marhon | UX/UI Design Portfolio",
    images: [preview],
    videos: [{
      url: new URL("/videos/portfolio-preview.mp4", site),
      type: "video/mp4",
      width: 1200,
      height: 630,
    }],
  },
  twitter: { card: "summary_large_image", images: [preview] },
};

export default function HomePage() {
  return (
    <div className="home-shell">
      <Hero />
      <ProjectGrid />
    </div>
  );
}
