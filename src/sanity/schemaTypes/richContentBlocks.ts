import { defineArrayMember, defineField } from "sanity";

/**
 * Shared rich-content Portable Text array definition for Sanity Studio (`blogPost` & `exam`).
 * Supports headings, formatted text, inline links, uploaded Images & GIFs, external GIFs,
 * YouTube video embeds, interactive CTA/resource link cards, comparison tables, callouts, and dividers.
 */
export const richContentBlocks = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Normal Paragraph", value: "normal" },
      { title: "Heading 2 (Section)", value: "h2" },
      { title: "Heading 3 (Sub-section)", value: "h3" },
      { title: "Heading 4 (Minor)", value: "h4" },
      { title: "Blockquote", value: "blockquote" },
    ],
    lists: [
      { title: "Bullet List", value: "bullet" },
      { title: "Numbered List", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Bold", value: "strong" },
        { title: "Italic", value: "em" },
        { title: "Underline", value: "underline" },
        { title: "Strikethrough", value: "strike-through" },
        { title: "Highlight", value: "highlight" },
        { title: "Inline Code", value: "code" },
      ],
      annotations: [
        {
          name: "link",
          type: "object",
          title: "Hyperlink / External URL",
          fields: [
            defineField({
              name: "href",
              type: "url",
              title: "Link URL",
              validation: (rule) =>
                rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
            }),
            defineField({
              name: "blank",
              type: "boolean",
              title: "Open in new tab?",
              initialValue: true,
            }),
          ],
        },
      ],
    },
  }),

  // 1. Uploaded Image or GIF
  defineArrayMember({
    type: "image",
    title: "Image / Uploaded GIF",
    options: {
      hotspot: true,
      accept: "image/*,.gif",
    },
    fields: [
      defineField({ name: "caption", title: "Caption (Optional)", type: "string" }),
      defineField({ name: "alt", title: "Alt Text (SEO & Accessibility)", type: "string" }),
      defineField({
        name: "layout",
        title: "Width Style",
        type: "string",
        options: {
          list: [
            { title: "Standard Rounded", value: "standard" },
            { title: "Full Editorial Width", value: "wide" },
          ],
        },
        initialValue: "standard",
      }),
    ],
  }),

  // 2. External or Uploaded Animated GIF Block
  defineArrayMember({
    name: "gifMedia",
    type: "object",
    title: "Animated GIF (Upload or URL)",
    fields: [
      defineField({
        name: "gifFile",
        title: "Upload GIF File",
        type: "file",
        options: { accept: "image/gif,.gif" },
      }),
      defineField({
        name: "gifUrl",
        title: "Or Paste Direct GIF URL (Giphy / CDN .gif)",
        type: "url",
      }),
      defineField({ name: "alt", title: "Alt Description", type: "string" }),
      defineField({ name: "caption", title: "Caption (Optional)", type: "string" }),
    ],
    preview: {
      select: {
        title: "caption",
        subtitle: "gifUrl",
      },
      prepare({ title, subtitle }) {
        return {
          title: title || "Animated GIF Block",
          subtitle: subtitle || "Uploaded GIF asset",
        };
      },
    },
  }),

  // 3. YouTube Video Embed
  defineArrayMember({
    name: "youtube",
    type: "object",
    title: "YouTube Video Embed",
    fields: [
      defineField({
        name: "url",
        title: "YouTube Video URL",
        type: "url",
        description: "Supports youtube.com/watch?v=..., youtu.be/..., or /shorts/...",
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: "title",
        title: "Video Heading / Label",
        type: "string",
      }),
      defineField({
        name: "caption",
        title: "Caption Below Video (Optional)",
        type: "string",
      }),
    ],
    preview: {
      select: {
        title: "title",
        subtitle: "url",
      },
      prepare({ title, subtitle }) {
        return {
          title: title || "YouTube Video",
          subtitle: subtitle || "No URL set",
        };
      },
    },
  }),

  // 4. Interactive Action Link / Official Button Card
  defineArrayMember({
    name: "ctaLink",
    type: "object",
    title: "Action Button / Official Link Card",
    fields: [
      defineField({
        name: "label",
        title: "Button / Link Label",
        type: "string",
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: "url",
        title: "Destination URL (External https:// or Internal /colleges...)",
        type: "url",
        validation: (rule) =>
          rule.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
      }),
      defineField({
        name: "description",
        title: "Helper Description (Optional)",
        type: "string",
      }),
      defineField({
        name: "style",
        title: "Display Style",
        type: "string",
        options: {
          list: [
            { title: "Red Primary Button", value: "primary" },
            { title: "Clean Resource Card", value: "card" },
          ],
        },
        initialValue: "card",
      }),
    ],
    preview: {
      select: {
        title: "label",
        subtitle: "url",
      },
    },
  }),

  // 5. Advisory Tip / Alert Callout Box
  defineArrayMember({
    name: "callout",
    type: "object",
    title: "Advisory Tip / Important Notice",
    fields: [
      defineField({
        name: "tone",
        title: "Callout Tone",
        type: "string",
        options: {
          list: [
            { title: "Mentor Tip (Dark Navy)", value: "tip" },
            { title: "Deadline / Urgent Alert (Red)", value: "alert" },
            { title: "Verified Info (Emerald)", value: "info" },
          ],
        },
        initialValue: "tip",
      }),
      defineField({ name: "title", title: "Heading", type: "string" }),
      defineField({ name: "body", title: "Message Text", type: "text", rows: 3 }),
    ],
    preview: {
      select: { title: "title", subtitle: "tone" },
    },
  }),

  // 6. Structured Data / Comparison Table
  defineArrayMember({
    name: "dataTable",
    type: "object",
    title: "Comparison / Data Table",
    fields: [
      defineField({ name: "heading", title: "Table Title (Optional)", type: "string" }),
      defineField({
        name: "columns",
        title: "Column Headers",
        type: "array",
        of: [defineArrayMember({ type: "string" })],
      }),
      defineField({
        name: "rows",
        title: "Table Rows",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            fields: [
              defineField({
                name: "cells",
                title: "Row Cells (Match Column Order)",
                type: "array",
                of: [defineArrayMember({ type: "string" })],
              }),
            ],
            preview: {
              select: { cells: "cells" },
              prepare({ cells }) {
                return {
                  title: Array.isArray(cells) ? cells.join(" | ") : "Row",
                };
              },
            },
          }),
        ],
      }),
    ],
    preview: {
      select: { title: "heading" },
      prepare({ title }) {
        return { title: title || "Comparison Table" };
      },
    },
  }),

  // 7. Divider Line
  defineArrayMember({
    name: "divider",
    type: "object",
    title: "Section Divider",
    fields: [
      defineField({
        name: "style",
        title: "Divider Style",
        type: "string",
        options: { list: ["subtle", "accent"] },
        initialValue: "subtle",
      }),
    ],
    preview: {
      prepare() {
        return { title: "── Section Divider ──" };
      },
    },
  }),
];
