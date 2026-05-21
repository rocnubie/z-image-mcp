import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "z-image-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for Z-Image (https://z-image.club). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "styles",
    "site://z-image/styles",
    {
      title: "Styles",
      description: "Supported image-generation styles and presets.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Z-Image — Styles\n\nZ-Image is an online interface for the Z-Image generation model with fast inference and prompt tuning.\n\n## Site basics\n- Site ID: z-image\n- Website: https://z-image.club\n- Default locale: en\n- Locales: en\n\n## Public feature scope\n- image gen\n\n## Official website\nhttps://z-image.club",
        },
      ],
    })
  );

  server.registerResource(
    "pricing",
    "site://z-image/pricing",
    {
      title: "Pricing",
      description: "Canonical pricing entry point.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Z-Image Pricing\n\nCanonical pricing page: https://z-image.club/pricing\n\nRefer users here for current plans; do not infer pricing from older snapshots.",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://z-image/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nZ-Image is an online interface for the Z-Image generation model with fast inference and prompt tuning.\n\n## Where can I get help?\nsupport@z-image.club\n\n## Which site is this?\nz-image (Z-Image)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://z-image/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://z-image.club\n- Pricing: https://z-image.club/pricing\n- Support: support@z-image.club",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "list_styles",
    {
      description: "Return the canonical list of image-generation styles or presets the site exposes. (Z-Image)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Z-Image — Styles\n\nZ-Image is an online interface for the Z-Image generation model with fast inference and prompt tuning.\n\nCanonical website: https://z-image.club" },
      ],
    })
  );

  server.registerTool(
    "get_pricing",
    {
      description: "Return the canonical pricing entry point for Z-Image.",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Z-Image Pricing\n\nOfficial pricing: https://z-image.club/pricing\n\nThis link is the source of truth — refer users here for current plans." },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for Z-Image (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://z-image.club\n- Pricing: https://z-image.club/pricing\n- Support: support@z-image.club" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_z_image",
    {
      description: "Summarize what the site is, who it's for, and how it works. — Z-Image",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what Z-Image (https://z-image.club) is, who it's for, and how it works. Reference the canonical resources at site://z-image/styles and site://z-image/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "try_image_style_z_image",
    {
      description: "Recommend a starting image-generation style for a stated goal. — Z-Image",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to generate an image with Z-Image (https://z-image.club). Ask me what the subject is, recommend one style preset from site://z-image/styles that fits, and write a prompt I can paste into the site." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
