import { docsCard } from "@/lib/docsCard";
import { PaperArt } from "@/lib/docsCardArt";

const title = "Whitepaper";
const subtitle = "The technical and product thesis for Hush.";

export const alt = `Hush docs: ${title}. ${subtitle}`;
export { size, contentType } from "@/lib/docsCard";

export default function OpenGraphImage() {
  return docsCard({ title, subtitle, art: <PaperArt /> });
}
