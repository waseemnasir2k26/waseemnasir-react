
// /v/* and /variants are gone (308 -> /), so they no longer need a Disallow.
// /brand stays out of the index.
const DISALLOW = ["/brand"];
const ALLOW = ["/"];

// Named AI/answer-engine crawlers get an explicit allow block. The wildcard
// rule already permits them, but explicit named allows are (a) weighted by
// some operators and (b) a visible AEO signal on a site that sells AEO.
const AI_BOTS = [
  // OpenAI
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  // Anthropic
  "ClaudeBot",
  "anthropic-ai",
  "Claude-Web",
  "Claude-SearchBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google AI
  "Google-Extended",
  "GoogleOther",
  // xAI / Grok
  "GrokBot",
  "xAI-Bot",
  // Common Crawl (training-data feeder)
  "CCBot",
  // Microsoft / Bing
  "Bingbot",
  // Apple Intelligence
  "Applebot",
  "Applebot-Extended",
  // Meta AI
  "Meta-ExternalAgent",
  "FacebookBot",
  // Others
  "cohere-ai",
  "MistralAI-User",
  "DuckDuckBot",
  "Bytespider",
  "Amazonbot",
  "YouBot",
];

// Served by a route handler (not app/robots.ts) because Next's metadata
// robots type cannot emit the Content-Signal directive (contentsignals.org).
// Output is the same text Next generated before, plus that one line in every
// group (a named crawler reads only its own group, RFC 9309). ai-train is left
// unstated on purpose: that is an owner decision. 2026-12-24.
const CONTENT_SIGNAL = "search=yes, ai-input=yes";
const SITEMAP = "https://www.waseemnasir.com/sitemap.xml";

function group(userAgent: string, extra: string[] = []): string {
  return [
    `User-Agent: ${userAgent}`,
    ...extra,
    ...ALLOW.map((p) => `Allow: ${p}`),
    ...DISALLOW.map((p) => `Disallow: ${p}`),
    "",
  ].join("\n");
}

export const dynamic = "force-static";

export function GET(): Response {
  const body =
    ["*", ...AI_BOTS].map((ua) => group(ua, [`Content-Signal: ${CONTENT_SIGNAL}`])).join("\n") +
    `\nSitemap: ${SITEMAP}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
