import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Aspirant Vision CMS")
    .items([
      S.documentTypeListItem("exam").title("Entrance Exams Management"),
      S.documentTypeListItem("blogPost").title("Blogs & Admission Guides"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== "exam" && item.getId() !== "blogPost"
      ),
    ]);
