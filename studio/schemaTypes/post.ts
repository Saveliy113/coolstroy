import { defineArrayMember, defineField, defineType } from "sanity";
import { transliterateSlug } from "./category";

export const postType = defineType({
  name: "post",
  title: "Статья",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Заголовок статьи",
      type: "string",
      description: "Короткий и понятный заголовок, например: «Наливной пол с перепадом 2 мм»",
      validation: (rule) => rule.required().min(5).max(120),
    }),
    defineField({
      name: "slug",
      title: "Адрес страницы (URL)",
      type: "slug",
      description: "Нажмите «Generate», чтобы ссылка создалась автоматически из заголовка",
      options: {
        source: "title",
        maxLength: 90,
        slugify: transliterateSlug,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Рубрика",
      type: "reference",
      to: [{ type: "category" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Главная статья",
      type: "boolean",
      initialValue: false,
      description:
        "Показывать большой карточкой в блоке блога на главной странице и первой в списке",
    }),
    defineField({
      name: "publishedAt",
      title: "Дата публикации",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Обложка",
      type: "image",
      description: "Лучше использовать реальное фото с объекта в хорошем качестве",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "Описание фото (alt)",
          type: "string",
          description: "Коротко опишите, что на фото (важно для SEO)",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Краткий анонс",
      type: "text",
      rows: 3,
      description: "1–2 предложения: что узнает читатель. Показывается в карточке и в поиске.",
      validation: (rule) => rule.required().max(260),
    }),
    defineField({
      name: "body",
      title: "Текст статьи",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Обычный текст", value: "normal" },
            { title: "Заголовок раздела", value: "h2" },
            { title: "Подзаголовок", value: "h3" },
            { title: "Цитата", value: "blockquote" },
          ],
          lists: [
            { title: "Маркированный список", value: "bullet" },
            { title: "Нумерованный список", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Жирный", value: "strong" },
              { title: "Курсив", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Ссылка",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "tel"],
                      }),
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          title: "Фотография",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Описание фото (alt)",
              type: "string",
            }),
            defineField({
              name: "caption",
              title: "Подпись под фото",
              type: "string",
            }),
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Совет мастера / заметка",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Заголовок заметки",
              type: "string",
              initialValue: "На практике",
            }),
            defineField({
              name: "text",
              title: "Текст заметки",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "text",
            },
          },
        }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: "Сначала новые",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      category: "category.title",
      featured: "featured",
      media: "coverImage",
    },
    prepare({ title, category, featured, media }) {
      return {
        title,
        subtitle: [featured ? "Главная" : null, category].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
