import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  basePath: "/studio",
  name: "aspirant-vision-studio",
  title: "Aspirant Vision Content Studio",
  projectId: projectId || "placeholder-id",
  dataset,
  plugins: [structureTool({ structure })],
  schema,
  apiVersion,
});
