import { type SchemaTypeDefinition } from "sanity";
import { examType } from "./examType";
import { blogPostType } from "./blogPostType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [examType, blogPostType],
};
