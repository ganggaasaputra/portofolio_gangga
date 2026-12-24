import { projects } from "@/data/projects";
import { siteUrl } from "./seo";

export default function sitemap() {
  return [
    { url: siteUrl },
    ...projects.map(({ path }) => ({ url: `${siteUrl}${path}` })),
  ];
}
