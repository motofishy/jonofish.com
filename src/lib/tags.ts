const LABELS: Record<string, string> = {
  marketing: "Marketing",
  seo: "SEO",
  aeo: "AEO",
  ppc: "PPC",
  analytics: "Analytics",
  tennis: "Tennis",
  moto: "Motorcycles",
  hiking: "Hiking",
  climbing: "Climbing",
  personal: "Personal",
};

export function tagLabel(tag: string): string {
  return LABELS[tag] ?? tag.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
