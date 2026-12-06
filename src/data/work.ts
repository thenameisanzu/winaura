// Selected Work. Leave the array empty to show the "in preparation" state.
// Per the content brief: label concept / demonstration projects clearly and
// publish client work only with permission.

export type WorkItem = {
  title: string;
  category: string; // e.g. "Website", "Branding"
  kind: "Client project" | "Concept project" | "Demonstration";
  description: string;
  href?: string; // live URL (optional)
  image?: string; // path in /public (optional)
};

export const WORK: WorkItem[] = [];
