import { defineArrayMember, defineField, defineType } from "sanity";
import { richContentBlocks } from "./richContentBlocks";

export const blogPostType = defineType({
  name: "blogPost",
  title: "Blog & Admission Guide",
  type: "document",
  groups: [
    { name: "editorial", title: "Article Content", default: true },
    { name: "meta", title: "Category, Author & Publishing" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Article Title",
      type: "string",
      group: "editorial",
      validation: (rule) => rule.required().min(10).max(140),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "editorial",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short Summary / Excerpt",
      type: "text",
      rows: 3,
      group: "editorial",
      validation: (rule) => rule.required().max(260),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "editorial",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "coverImageUrl",
      title: "Fallback Static Image Path (Optional)",
      type: "string",
      group: "editorial",
      description: "e.g., /images/ss_crops/blog_1.png",
    }),
    defineField({
      name: "body",
      title: "Article Body (Text, Images, GIFs, YouTube Videos, Links & Tables)",
      type: "array",
      group: "editorial",
      of: richContentBlocks,
    }),

    // METADATA
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "meta",
      options: {
        list: [
          "Admission Guide",
          "Career",
          "Counselling",
          "Exam Strategy",
          "College Reviews",
          "Scholarships",
        ],
      },
      initialValue: "Admission Guide",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Feature on Homepage & Top of Blogs",
      type: "boolean",
      group: "meta",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      group: "meta",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "readTime",
      title: "Estimated Read Time",
      type: "string",
      group: "meta",
      initialValue: "5 min read",
    }),
    defineField({
      name: "authorName",
      title: "Author Name",
      type: "string",
      group: "meta",
      initialValue: "Aspirant Vision Editorial Desk",
    }),
    defineField({
      name: "authorRole",
      title: "Author Role / Designation",
      type: "string",
      group: "meta",
      initialValue: "Senior Academic Advisory Team",
    }),
    defineField({
      name: "authorImage",
      title: "Author Image",
      type: "image",
      group: "meta",
      options: { hotspot: true },
    }),
    defineField({
      name: "tags",
      title: "Topic Tags",
      type: "array",
      group: "meta",
      of: [defineArrayMember({ type: "string" })],
    }),

    // SEO
    defineField({
      name: "seoTitle",
      title: "SEO Meta Title (Optional)",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Meta Description (Optional)",
      type: "text",
      rows: 2,
      group: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
