import { ArrowRight, CircleHelp, FileSearch, Package, ReceiptText } from "lucide-react";
import { architecture, exceptions, finalDesigns, overview, undoSteps, wireframes, type Screen } from "@/data/agentic-workflows";
import { agenticProject } from "@/data/case-studies";
import { ExpandableImage } from "./expandable-image";
import { CaseStudyLayout } from "./case-study-layout";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "the-challenge", label: "The Challenge" },
  { id: "understanding-the-workflows", label: "Understanding the Workflows" },
  { id: "exploring-the-experience", label: "Exploring the Experience" },
  { id: "design-decisions", label: "Design Decisions" },
  { id: "final-designs", label: "Final Designs" },
  { id: "reflections", label: "Reflections" },
];

const workflows = [
  {
    Icon: FileSearch,
    title: "Document Processing",
    task: "Check extracted information against the original document. Correct missing or uncertain fields before confirming.",
  },
  {
    Icon: ReceiptText,
    title: "Invoice Decisioning",
    task: "Find out why an invoice was flagged, then decide whether to resolve the issue or escalate it to a manager.",
  },
  {
    Icon: Package,
    title: "Inventory Management",
    task: "Check stock levels and the reasoning behind a recommendation. Accept it, adjust it, or escalate it for review.",
  },
];

const steps = [
  "AI flags an issue",
  "AI explains why",
  "AI suggests an action",
  "A person reviews or intervenes",
];

function ScreenGallery({ screens, numbered = false }: { screens: Screen[]; numbered?: boolean }) {
  return (
    <div className={numbered ? "case-explorations agentic-sequence" : "case-iterations"}>
      {screens.map(({ title, caption, image, preview }, index) => (
        <figure key={image.src} data-preview={preview}>
          {numbered && <p className="case-index">0{index + 1}</p>}
          <ExpandableImage image={image} label={title} />
          <figcaption>
            <h3>{title}</h3>
            <p>{caption}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function AgenticWorkflows() {
  return (
    <CaseStudyLayout
      sections={sections}
      title={agenticProject.title}
      lead="Designing AI-powered workflows that keep people in control."
      intro={
        <>
          <p>During my co-op at WSIB, I worked on an agentic AI proof of concept for document processing, invoice review, and inventory management.</p>
          <p>On a team of three designers, I owned the design of the invoice decisioning and inventory management workflows. My focus was helping people understand why AI recommended an action and giving them a way to change it.</p>
        </>
      }
      highlights={[["60%", "fewer proposed invoice screens and forms"], ["3", "workflows explored"], ["2", "review roles"]]}
      image={overview}
      imageLabel="inventory management overview"
      metadata={[
        ["Role", "UX Designer"],
        ["Team", "3 designers"],
        ["Tools", "Figma"],
        ["Duration", "~ 6 months"],
        ["Scope", <>Workflow mapping<br />Wireframing<br />Interaction design</>],
      ]}
    >
      <section id="the-challenge" className="case-section" aria-labelledby="challenge-title">
        <h2 id="challenge-title">The Challenge</h2>
        <h3>What happens when AI starts taking action?</h3>
        <p>A missing field in a document, a potentially fraudulent invoice, and a low-stock recommendation all call for different levels of attention. A reviewer might be able to correct a field immediately, while a suspicious invoice might need a manager’s judgment.</p>
        <p>The challenge was to help people spot the decisions that needed their attention, understand the reasoning behind each recommendation, and step in when necessary.</p>
        <div className="case-callout case-question">
          <CircleHelp aria-hidden="true" size={24} />
          <p>How might we make AI-assisted workflows more efficient without taking control away from the people responsible for the decisions?</p>
        </div>
        <ol className="agentic-flow" aria-label="Proposed review flow">
          {steps.map((step, index) => (
            <li key={step}>
              <span>{step}</span>
              {index < steps.length - 1 && <ArrowRight size={18} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </section>

      <section id="understanding-the-workflows" className="case-section" aria-labelledby="workflows-title">
        <h2 id="workflows-title">Understanding the Workflows</h2>
        <h3>Breaking down the different use cases</h3>
        <p>We mapped three workflows to identify where AI could assist and where people still needed to make a decision. For each one, we considered what a reviewer would need to see, what might require attention, and which actions should be available next.</p>
        <div className="case-explorations">
          {workflows.map(({ Icon, title, task }) => (
            <div className="case-theme" key={title}>
              <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{task}</p>
            </div>
          ))}
        </div>
        <ScreenGallery screens={architecture} />
      </section>

      <section id="exploring-the-experience" className="case-section" aria-labelledby="exploring-title">
        <h2 id="exploring-title">Exploring the Experience</h2>
        <h3>From workflows to wireframes</h3>
        <p>Once we had mapped the main flows, we broke them down into list views, detailed review screens, confirmation states, and escalation paths.</p>
        <p>For inventory management, I wanted reviewers to be able to scan a list of products and spot what needed attention before opening a product page.</p>
        <ScreenGallery screens={wireframes} />
      </section>

      <section id="design-decisions" className="case-section" aria-labelledby="decisions-title">
        <h2 id="decisions-title">Design Decisions</h2>
        <h3>Simplifying invoice review</h3>
        <p>I combined three invoice exception workflows into one review flow, reducing the number of proposed invoice screens and forms by 60%. Reviewers could find the issue, the evidence, and the next step in the same place. The actions available to them depended on why the invoice was flagged.</p>
        <ScreenGallery screens={exceptions} numbered />

        <div className="case-research">
          <h3>Keeping people in control</h3>
          <p>For inventory management, I had to account for orders the system had already approved. I designed a way for reviewers to inspect a reorder, undo the approval within a limited window, and return the item to manual review.</p>
          <ScreenGallery screens={undoSteps} numbered />
        </div>
      </section>

      <section id="final-designs" className="case-section" aria-labelledby="final-title">
        <h2 id="final-title">Final Designs</h2>
        <h3>Bringing the workflows together</h3>
        <p>The high-fidelity designs followed a common pattern across all three workflows. Reviewers could start with an overview, open an item to inspect the evidence, and decide what to do next.</p>
        <div className="case-detail-list">
          {finalDesigns.map(({ title, caption, image }, index) => (
            <figure className="case-detail agentic-showcase" key={image.src}>
              <figcaption>
                <h3><span>0{index + 1}</span> {title}</h3>
                <p>{caption}</p>
              </figcaption>
              <ExpandableImage image={image} label={title + " final design"} />
            </figure>
          ))}
        </div>
        <p className="mt-7">The proof of concept reached both a demo and testing during my co-op.</p>
      </section>

      <section id="reflections" className="case-section" aria-labelledby="reflections-title">
        <h2 id="reflections-title">Reflections</h2>
        <h3>Designing for the moments that matter</h3>
        <p>The inventory workflow changed how I think about automation. Once the system had approved an action, the reviewer’s question shifted from “Should I accept this?” to “Can I still change it?”</p>
        <p>That question helped me see why the moments after an AI decision deserve as much design attention as the recommendation itself. People need to know what happened, why it happened, and what they can still do about it.</p>
      </section>
    </CaseStudyLayout>
  );
}
