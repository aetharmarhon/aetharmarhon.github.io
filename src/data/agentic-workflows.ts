import type { CaseStudyImage } from "@/components/case-study/expandable-image";
import overviewImage from "../../public/images/case-studies/agentic-workflows/agentic-screens-thumbnail.png";

export type Screen = {
  title: string;
  caption: string;
  image: CaseStudyImage;
  preview?: "confirmation";
};

function screen(name: string, width: number, height: number, alt: string): CaseStudyImage {
  return {
    src: `/images/case-studies/agentic-workflows/${name}.png`,
    width, height, alt, unoptimized: true,
  };
}

export const overview: CaseStudyImage = {
  src: overviewImage.src,
  width: overviewImage.width,
  height: overviewImage.height,
  alt: "Inventory management dashboard in front of a purchase order and a recommendation approval confirmation.",
  unoptimized: true,
};

export const architecture = [
  {
    title: "Invoice Decisioning",
    caption: "The invoice list leads to the evidence behind a flag, then to a decision and confirmation.",
    image: screen("invoice-architecture", 2391, 4380, "Invoice flow from the issue list through extracted data, an explanation, review actions, and confirmation."),
  },
  {
    title: "Inventory Management",
    caption: "An extra step lets reviewers weigh the recommendation before they confirm an action.",
    image: screen("inventory-architecture", 2391, 4380, "Inventory flow from stock status through item details, the reasoning behind a recommendation, and the choice to accept, adjust, or escalate."),
  },
];

export const wireframes = [
  {
    title: "Low-Fidelity Wireframe",
    caption: "I grouped inventory by stock and order status, with search, filters, and sorting above the table.",
    image: screen("inventory-lofi", 2880, 2048, "Grayscale inventory wireframe with four tabs and a table of placeholder products."),
  },
  {
    title: "Mid-Fidelity Wireframe",
    caption: "I added stock labels, a short explanation for each issue, and a View or Review action on each row.",
    image: screen("inventory-midfi", 4320, 4245, "Inventory table with stock levels, issue details, and a separate action column."),
  },
];

export const exceptions = [
  {
    title: "Suspected Fraud",
    caption: "Reviewers can compare a possible duplicate with an earlier invoice and check for unusual amounts.",
    image: screen("invoice-fraud", 4326, 10155, "Potential fraud summary with a duplicate invoice, an unusual payment pattern, and related documents."),
  },
  {
    title: "Mismatched Details",
    caption: "A quantity discrepancy prompts reviewers to check the invoice against the purchase order.",
    image: screen("invoice-mismatch", 4326, 8409, "Invoice mismatch summary showing a quantity discrepancy and links to reference documents."),
  },
  {
    title: "Pending Information",
    caption: "A list of missing fields tells reviewers which details to request, such as the invoice date and vendor address.",
    image: screen("invoice-pending", 4326, 8481, "Pending invoice with missing information listed under key indicators."),
  },
];

export const undoSteps: Screen[] = [
  {
    title: "Review the Reorder",
    caption: "The summary explains why the system placed the order. A timer shows how long the reviewer has to undo it.",
    image: screen("inventory-auto-approved", 1442, 2662, "Automatically approved reorder with stock details, a cost estimate, and an option to undo approval."),
  },
  {
    title: "Explain the Reversal",
    caption: "The reviewer selects a reason and acknowledges that reversing the approval will cancel the order.",
    image: screen("inventory-undo", 4326, 9403, "Undo form with the order details, reasons for reversing approval, and a cancellation warning."),
  },
  {
    title: "Return to Manual Review",
    preview: "confirmation",
    caption: "The confirmation lets the reviewer open the product for manual review or return to the inventory list.",
    image: screen("inventory-undo-confirmed", 4320, 8786, "Auto-Approval Undone dialog with options to review the product manually or return to inventory."),
  },
];

export const finalDesigns = [
  {
    title: "Document Processing",
    caption: "The original document sits beside the extracted fields. Grouping fields by confidence helps reviewers decide what to check first and see which values they’ve edited.",
    image: screen("document-review", 4320, 6138, "Document preview alongside fields grouped by major review, minor review, and high confidence. An edit to the due date is marked."),
  },
  {
    title: "Invoice Decisioning",
    caption: "The review queue brings all three exceptions together. The issue type tells reviewers why an invoice was flagged, while the status tells them whether it still needs attention.",
    image: screen("invoice-queue", 4405, 4229, "Invoice queue with separate columns for issue type, date detected, status, and review actions."),
  },
  {
    title: "Inventory Management",
    caption: "The final dashboard distinguishes pending reviews from approved, rejected, and auto-approved orders. Reviewers can filter the list by priority or category and open an item directly.",
    image: screen("inventory-dashboard", 4407, 4170, "Inventory dashboard with active filters, order statuses, and actions to review or view each product."),
  },
];
