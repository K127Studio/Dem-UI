import { ModuleRenderer, type ContentModule } from "@dem-ui/core";

const post: ContentModule[] = [
  { id: "1", type: "paragraph", props: { children: "Rendered from stored JSON.", size: "lg" } },
  { id: "2", type: "spacer", props: { height: "sm", type: "divider" } },
  { id: "3", type: "markdown", props: { content: "## Title\n\nWith **bold** text." } },
];

export function Post() {
  return <ModuleRenderer modules={post} resolveMedia={(url) => `https://cdn.example.com/${url}`} />;
}
