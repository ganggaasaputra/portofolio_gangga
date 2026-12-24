import { projectPaths, siteUrl } from "./seo";

export default function sitemap() {
  return [
    { url: siteUrl },
    ...projectPaths.map((path) => ({ url: `${siteUrl}${path}` })),
  ];
}
