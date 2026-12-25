import { defineField, defineType } from "sanity";

const CYRILLIC_MAP: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

export function transliterateSlug(input: string): string {
  return input
    .toLowerCase()
    .split("")
    .map((char) => CYRILLIC_MAP[char] ?? char)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export const categoryType = defineType({
  name: "category",
  title: "Рубрика",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Название рубрики",
      type: "string",
      description: "Например: Полы, Стены и декор, Инженерка, Цены",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "slug",
      title: "Короткий адрес (URL)",
      type: "slug",
      options: {
        source: "title",
        slugify: transliterateSlug,
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "slug.current",
    },
  },
});
