"use client";

import React from "react";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Lightbulb,
  PlayCircle,
} from "lucide-react";
import type { BlogFallbackSection } from "@/lib/blogs/data";
import { urlForSanityImage } from "@/sanity/lib/client";

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "").split("/")[0] || null;
    }
    if (parsed.pathname.includes("/shorts/")) {
      return parsed.pathname.split("/shorts/")[1]?.split("/")[0] || null;
    }
    if (parsed.pathname.includes("/embed/")) {
      return parsed.pathname.split("/embed/")[1]?.split("/")[0] || null;
    }
    return parsed.searchParams.get("v");
  } catch {
    return null;
  }
}

const portableComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D] mt-8 mb-3 tracking-tight">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-lg sm:text-xl font-bold text-[#15182D] mt-6 mb-2.5">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-display text-base font-extrabold text-[#15182D] mt-5 mb-2">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="text-sm sm:text-base text-[#334155] leading-relaxed mb-4">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 pl-4 border-l-4 border-[#E31E2B] italic text-[#15182D] bg-[#FAFBFD] py-3 pr-4 rounded-r-xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="space-y-2 my-4 pl-5 list-disc text-sm sm:text-base text-[#334155]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="space-y-2 my-4 pl-5 list-decimal text-sm sm:text-base text-[#334155]">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-[#15182D]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline underline-offset-2">{children}</span>,
    "strike-through": ({ children }) => <s className="text-[#687086]">{children}</s>,
    highlight: ({ children }) => (
      <mark className="px-1.5 py-0.5 rounded bg-amber-100 text-[#15182D] font-semibold">
        {children}
      </mark>
    ),
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded bg-[#F1F3F7] text-[#E31E2B] font-mono text-xs sm:text-sm">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href: string = value?.href || "#";
      const openBlank = value?.blank !== false && href.startsWith("http");
      if (href.startsWith("/")) {
        return (
          <Link
            href={href}
            className="text-[#E31E2B] font-semibold underline underline-offset-2 hover:text-[#15182D]"
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target={openBlank ? "_blank" : undefined}
          rel={openBlank ? "noopener noreferrer" : undefined}
          className="text-[#E31E2B] font-semibold underline underline-offset-2 hover:text-[#15182D]"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const rawUrl: string | undefined = value?.assetUrl;
      const isGif = Boolean(rawUrl && rawUrl.toLowerCase().includes(".gif"));
      const imgUrl = isGif ? rawUrl : urlForSanityImage(value) || rawUrl;
      if (!imgUrl) return null;
      return (
        <figure
          className={`my-6 rounded-2xl overflow-hidden border border-[#E7E9F0] bg-white ${
            value?.layout === "wide" ? "w-full" : "max-w-2xl"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgUrl}
            alt={value?.alt || "Article visual"}
            className="w-full h-auto object-cover max-h-[480px]"
          />
          {value?.caption && (
            <figcaption className="px-4 py-2.5 text-xs text-[#687086] bg-[#FAFBFD] border-t border-[#E7E9F0]">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    gifMedia: ({ value }) => {
      const src: string | undefined = value?.gifFileUrl || value?.gifUrl;
      if (!src) return null;
      return (
        <figure className="my-6 rounded-2xl overflow-hidden border border-[#E7E9F0] bg-white max-w-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={value?.alt || value?.caption || "Animated guide GIF"}
            className="w-full h-auto max-h-[460px] object-contain bg-[#FAFBFD]"
          />
          {value?.caption && (
            <figcaption className="px-4 py-2.5 text-xs text-[#687086] bg-[#FAFBFD] border-t border-[#E7E9F0]">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    youtube: ({ value }) => {
      const videoId = extractYouTubeId(value?.url || "");
      if (!videoId) return null;
      return (
        <div className="my-7 rounded-2xl overflow-hidden border border-[#E7E9F0] bg-white shadow-2xs">
          {value?.title && (
            <div className="px-4 py-3 bg-[#FAFBFD] border-b border-[#E7E9F0] flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#15182D]">
              <PlayCircle className="w-4 h-4 text-[#E31E2B] shrink-0" />
              <span>{value.title}</span>
            </div>
          )}
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?rel=0`}
              title={value?.title || "YouTube Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
          {value?.caption && (
            <div className="px-4 py-2.5 text-xs text-[#687086] bg-[#FAFBFD] border-t border-[#E7E9F0]">
              {value.caption}
            </div>
          )}
        </div>
      );
    },
    ctaLink: ({ value }) => {
      const href: string = value?.url || "#";
      const isExternal = href.startsWith("http");
      if (value?.style === "primary") {
        return (
          <div className="my-6">
            {isExternal ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn-red inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-bold"
              >
                <span>{value?.label || "Open Link"}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <Link
                href={href}
                className="tactile-btn-red inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-bold"
              >
                <span>{value?.label || "Explore"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        );
      }

      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="my-5 p-4 rounded-2xl bg-[#FAFBFD] hover:bg-white border border-[#E7E9F0] hover:border-[#E31E2B]/40 transition-all flex items-center justify-between gap-4 group"
        >
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-[#15182D] group-hover:text-[#E31E2B] transition-colors">
              {value?.label}
            </div>
            {value?.description && (
              <p className="text-xs text-[#687086] mt-0.5 truncate">{value.description}</p>
            )}
          </div>
          {isExternal ? (
            <ExternalLink className="w-4 h-4 text-[#E31E2B] shrink-0" />
          ) : (
            <ArrowRight className="w-4 h-4 text-[#E31E2B] shrink-0" />
          )}
        </a>
      );
    },
    callout: ({ value }) => {
      const tone = value?.tone || "tip";
      if (tone === "alert") {
        return (
          <div className="my-6 rounded-2xl bg-red-50 border border-red-200 p-5 sm:p-6 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E31E2B]">
              <AlertTriangle className="w-4 h-4" />
              <span>{value?.title || "Important Alert"}</span>
            </div>
            <p className="text-sm text-[#15182D] leading-relaxed">{value?.body}</p>
          </div>
        );
      }
      if (tone === "info") {
        return (
          <div className="my-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 sm:p-6 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              <Info className="w-4 h-4" />
              <span>{value?.title || "Verified Update"}</span>
            </div>
            <p className="text-sm text-[#15182D] leading-relaxed">{value?.body}</p>
          </div>
        );
      }
      return (
        <div className="my-6 rounded-2xl bg-[#15182D] text-white p-5 sm:p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <Lightbulb className="w-4 h-4" />
            <span>{value?.title || "Mentor Advisory Note"}</span>
          </div>
          <p className="text-sm text-gray-200 leading-relaxed">{value?.body}</p>
        </div>
      );
    },
    dataTable: ({ value }) => {
      const cols: string[] = Array.isArray(value?.columns) ? value.columns : [];
      const rows: Array<{ cells?: string[] }> = Array.isArray(value?.rows) ? value.rows : [];
      if (cols.length === 0 && rows.length === 0) return null;
      return (
        <div className="my-6 rounded-2xl border border-[#E7E9F0] overflow-hidden bg-white">
          {value?.heading && (
            <div className="px-4 py-3 bg-[#FAFBFD] border-b border-[#E7E9F0] text-xs sm:text-sm font-extrabold text-[#15182D]">
              {value.heading}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              {cols.length > 0 && (
                <thead>
                  <tr className="bg-[#FAFBFD] border-b border-[#E7E9F0] text-[#687086] text-[11px] uppercase">
                    {cols.map((col, idx) => (
                      <th key={idx} className="py-3 px-4 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-gray-100">
                {rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#FAFBFD]/60">
                    {(row.cells || []).map((cell, cIdx) => (
                      <td key={cIdx} className="py-3 px-4 text-[#15182D] font-medium">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    },
    divider: ({ value }) => (
      <hr
        className={`my-8 ${
          value?.style === "accent"
            ? "border-t-2 border-[#E31E2B]/30 w-24 mx-auto"
            : "border-t border-[#E7E9F0]"
        }`}
      />
    ),
  },
};

export function BlogContentRenderer({
  sanityBody,
  fallbackSections,
}: {
  sanityBody?: unknown[];
  fallbackSections?: BlogFallbackSection[];
}) {
  if (Array.isArray(sanityBody) && sanityBody.length > 0) {
    return (
      <div className="prose-none">
        <PortableText value={sanityBody as any} components={portableComponents} />
      </div>
    );
  }

  if (!fallbackSections || fallbackSections.length === 0) {
    return (
      <p className="text-sm text-[#687086]">
        Full editorial content can be edited directly from Sanity Studio (`/studio`).
      </p>
    );
  }

  return (
    <div className="divide-y divide-[#F1F3F7]">
      {fallbackSections.map((sec, idx) => (
        <section
          key={idx}
          className={idx === 0 ? "pb-7 space-y-4" : "py-7 space-y-4 first:pt-0 last:pb-0"}
        >
          {sec.eyebrow && (
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E31E2B] block">
              {sec.eyebrow}
            </span>
          )}
          {sec.heading && (
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#15182D] tracking-tight leading-snug">
              {sec.heading}
            </h2>
          )}
          {sec.paragraphs.map((p, pIdx) => (
            <p
              key={pIdx}
              className="text-[15px] sm:text-base text-[#334155] leading-[1.75]"
            >
              {p}
            </p>
          ))}
          {sec.bullets && sec.bullets.length > 0 && (
            <ul className="space-y-2.5 pt-1">
              {sec.bullets.map((b, bIdx) => (
                <li
                  key={bIdx}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#15182D] bg-[#FAFBFD] border border-[#E7E9F0] rounded-xl px-4 py-3 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E31E2B] shrink-0 mt-1" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {sec.table && sec.table.rows.length > 0 && (
            <div className="mt-4 rounded-2xl border border-[#E7E9F0] overflow-hidden bg-white shadow-2xs">
              {sec.table.heading && (
                <div className="px-4 py-3 bg-[#15182D] text-white text-xs font-extrabold uppercase tracking-wider">
                  {sec.table.heading}
                </div>
              )}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FAFBFD] border-b border-[#E7E9F0] text-[#687086] text-[11px] uppercase">
                      {sec.table.columns.map((col, cIdx) => (
                        <th key={cIdx} className="py-3 px-4 font-bold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#FAFBFD]/60">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 ${
                              cIdx === 0
                                ? "font-bold text-[#15182D]"
                                : "text-[#475569] font-medium"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {sec.callout && (
            <div className="rounded-2xl bg-[#15182D] text-white p-5 sm:p-6 space-y-2 mt-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                <Lightbulb className="w-4 h-4" />
                <span>{sec.callout.title}</span>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">{sec.callout.body}</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
