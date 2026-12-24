import { docsCard } from "@/lib/docsCard";
import { WorkerArt } from "@/lib/docsCardArt";

const title = "Hush for Virtuals agents";
const subtitle = "Private payments for agents built on GAME, and private payouts on ACP.";

export const alt = `Hush docs: ${title}. ${subtitle}`;
export { size, contentType } from "@/lib/docsCard";

export default function OpenGraphImage() {
  return docsCard({ title, subtitle, art: <WorkerArt /> });
}
