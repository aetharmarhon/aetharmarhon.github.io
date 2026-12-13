"use client";

import { useEffect, useState } from "react";

export type ContentsSection = { id: string; label: string };

export function ContentsNav({ sections }: { sections: ContentsSection[] }) {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    let frame = 0;
    function update() {
      let current = sections[0].id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 150) current = section.id;
      }
      // Short final sections can reach the bottom before they reach the sticky nav.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        const target = sections.find(({ id }) => location.hash === `#${id}`);
        const top = target && document.getElementById(target.id)?.getBoundingClientRect().top;
        current = target && top !== undefined && top >= 0 ? target.id : sections[sections.length - 1].id;
      }
      setActive(current);
      frame = 0;
    }
    function onScroll() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <aside className="case-contents">
      <nav aria-label="Case study contents">
        <p>Contents</p>
        <ol>{sections.map(({ id, label }) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a></li>)}</ol>
      </nav>
    </aside>
  );
}
