import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  "";
const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  "production";

export default defineConfig({
  name: "coolstroy-blog",
  title: "Coolstroy · Блог",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Управление блогом")
          .items([
            S.listItem()
              .title("Все статьи")
              .schemaType("post")
              .child(
                S.documentTypeList("post")
                  .title("Все статьи")
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
            S.listItem()
              .title("Главные статьи (на главную)")
              .schemaType("post")
              .child(
                S.documentList()
                  .title("Главные статьи")
                  .filter('_type == "post" && featured == true')
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
            S.divider(),
            S.documentTypeListItem("category").title("Рубрики"),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});
