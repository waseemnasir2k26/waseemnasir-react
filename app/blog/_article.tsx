import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BlogShell,
  Mono,
  TagPill,
  Lead,
  P,
  H2,
  Strong,
  PullQuote,
  RelatedLinks,
  C,
  SHADOW,
} from "./_ui";
import { POSTS, type PostMeta } from "./posts";
import type { Block, Faq } from "./_content/types";

const SITE = "https://www.waseemnasir.com";
const WA_NUMBER = "+62 813 1607 7185";
const WA_LINK = "https://wa.me/6281316077185";
const EMAIL = "waseem@skynetjoe.com";

export function articleMetadata(post: PostMeta): Metadata {
  const url = `${SITE}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "Waseem Nasir",
      type: "article",
      publishedTime: post.date,
      authors: ["Waseem Nasir"],
      images: [
        { url: post.ogImage, width: 1600, height: 900, alt: post.ogAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.ogImage],
    },
  };
}

function jsonLd(post: PostMeta) {
  const url = `${SITE}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    image: `${SITE}${post.ogImage}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@id": `${SITE}/#person`,
      "@type": "Person",
      name: "Waseem Nasir",
      url: `${SITE}/about`,
    },
    publisher: {
      "@id": `${SITE}/#person`,
      "@type": "Person",
      name: "Waseem Nasir",
      url: SITE,
    },
  };
}

function faqLd(faq: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function videoLd(body: Block[]) {
  return body.flatMap((b) =>
    b.t === "video" && b.uploadDate
      ? [
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: b.title,
            description: b.description ?? b.caption,
            thumbnailUrl: `https://i.ytimg.com/vi/${b.id}/hqdefault.jpg`,
            uploadDate: b.uploadDate,
            embedUrl: `https://www.youtube.com/embed/${b.id}`,
            url: `https://youtu.be/${b.id}`,
          },
        ]
      : [],
  );
}

function renderBlock(b: Block, i: number) {
  switch (b.t) {
    case "lead":
      return <Lead key={i}>{b.text}</Lead>;
    case "h2":
      return <H2 key={i}>{b.text}</H2>;
    case "quote":
      return <PullQuote key={i}>{b.text}</PullQuote>;
    case "video":
      return (
        <figure key={i} className="mx-auto flex w-full max-w-[340px] flex-col gap-3">
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: "9 / 16",
              borderRadius: 20,
              border: `1px solid ${C.hairline}`,
              boxShadow: SHADOW.md,
              background: C.ink,
            }}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${b.id}`}
              title={b.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full"
              style={{ border: 0 }}
            />
          </div>
          <figcaption style={{ color: C.mute, fontSize: "0.88rem", lineHeight: 1.55 }}>
            {b.caption}{" "}
            <a
              href={`https://youtu.be/${b.id}`}
              className="bp-link"
              style={{ color: C.accent }}
              rel="noopener"
            >
              Watch on YouTube
            </a>
          </figcaption>
        </figure>
      );
    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return (
        <Tag
          key={i}
          className="flex flex-col gap-3 pl-6"
          style={{
            listStyle: b.ordered ? "decimal" : "disc",
            fontSize: "1.0625rem",
            lineHeight: 1.7,
            color: C.body,
          }}
        >
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </Tag>
      );
    }
    case "links":
      return (
        <ul
          key={i}
          className="flex flex-col gap-3 pl-6"
          style={{
            listStyle: "disc",
            fontSize: "1.0625rem",
            lineHeight: 1.7,
            color: C.body,
          }}
        >
          {b.items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className="bp-link"
                style={{ color: C.accent }}
                rel="noopener"
              >
                {it.label}
              </a>
              {": "}
              {it.note}
            </li>
          ))}
        </ul>
      );
    default:
      return <P key={i}>{b.text}</P>;
  }
}

export function otherPosts(slug: string): [string, string][] {
  return POSTS.filter((p) => p.slug !== slug)
    .sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0))
    .map((p) => [`/blog/${p.slug}`, p.title] as [string, string]);
}

export function ArticlePage({
  post,
  body,
  related,
  faq,
}: {
  post: PostMeta;
  body: Block[];
  related: [string, string][];
  faq?: Faq[];
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(post)) }}
      />
      {faq && faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faq)) }}
        />
      )}
      {videoLd(body).map((v) => (
        <script
          key={v.url}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(v) }}
        />
      ))}
      <BlogShell>
        <article className="mx-auto max-w-[760px] px-5 pt-14 sm:px-6 sm:pt-20">
          <div className="flex items-center gap-3">
            <Link href="/blog" className="bp-link">
              <Mono color={C.accent}>← Blog</Mono>
            </Link>
            <div
              style={{ height: 1, flex: 1, background: C.hairline }}
              aria-hidden
            />
          </div>

          <header className="mt-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <TagPill>{post.kind}</TagPill>
              <Mono color={C.mute} className="!tracking-[0.06em]">
                {post.dateLabel} · {post.readingTime}
              </Mono>
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(2rem,4.6vw,3.1rem)",
                lineHeight: 1.06,
                letterSpacing: "-0.028em",
                color: C.ink,
              }}
            >
              {post.title}
            </h1>
            <div className="mt-6 flex items-center gap-3">
              <span
                className="relative overflow-hidden"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  border: `1px solid ${C.hairline}`,
                  display: "inline-block",
                }}
              >
                <Image
                  src="/img/v2/avatar-waseem.jpg"
                  alt="Waseem Nasir"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <span style={{ color: C.body, fontSize: "0.92rem" }}>
                By <Strong>Waseem Nasir</Strong> · Founder, SkynetLabs
              </span>
            </div>
          </header>

          <figure
            className="relative mt-9 overflow-hidden"
            style={{
              borderRadius: 20,
              border: `1px solid ${C.hairline}`,
              boxShadow: SHADOW.md,
              aspectRatio: "16/9",
            }}
          >
            <Image
              src={post.ogImage}
              alt={post.ogAlt}
              fill
              priority
              sizes="(max-width:768px) 92vw, 760px"
              className="object-cover"
              style={{ filter: "saturate(0.95) contrast(1.02)" }}
            />
          </figure>

          <div className="mt-10 flex flex-col gap-6">
            {body.map(renderBlock)}

            {faq && faq.length > 0 && (
              <section aria-label="Frequently asked questions" className="flex flex-col gap-6">
                <H2>Questions people ask</H2>
                {faq.map((f) => (
                  <div key={f.q} className="flex flex-col gap-2">
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 600,
                        fontSize: "1.2rem",
                        color: C.ink,
                      }}
                    >
                      {f.q}
                    </h3>
                    <P>{f.a}</P>
                  </div>
                ))}
              </section>
            )}

            <div
              className="mt-4"
              style={{
                border: `1px solid ${C.hairline}`,
                borderRadius: 18,
                padding: "1.5rem",
                boxShadow: SHADOW.md,
              }}
            >
              <Mono color={C.accent}>Talk to me</Mono>
              <p
                className="mt-3"
                style={{ color: C.body, fontSize: "1.02rem", lineHeight: 1.65 }}
              >
                If this sounds like your business, message me on WhatsApp at{" "}
                <a
                  href={WA_LINK}
                  className="bp-link"
                  style={{ color: C.accent }}
                  rel="noopener"
                >
                  {WA_NUMBER}
                </a>{" "}
                or email{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="bp-link"
                  style={{ color: C.accent }}
                >
                  {EMAIL}
                </a>
                . I will tell you honestly what I would do first. More about
                what I build is at{" "}
                <a
                  href="https://skynetjoe.com"
                  className="bp-link"
                  style={{ color: C.accent }}
                  rel="noopener"
                >
                  skynetjoe.com
                </a>
                .
              </p>
            </div>
          </div>

          <RelatedLinks items={related} />
          <div className="pb-4" />
        </article>
      </BlogShell>
    </>
  );
}
