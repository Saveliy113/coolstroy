import { z } from "zod";
import { CONTACTS } from "@/content/content";

export const OBJECT_TYPES = [
  "Квартира",
  "Частный дом",
  "Коммерческое помещение",
  "Отдельные работы",
] as const;

export const VISIT_DAYS = ["Сегодня", "Завтра", "На выходных"] as const;

/** Оставляет только цифры номера после +7 (при вставке 8/7 + 10 цифр отбрасывает код страны). */
export function normalizeKzPhoneDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
    return digits.slice(1);
  }
  return digits.slice(0, 10);
}

/** Форматирует до 10 цифр в вид `(777) 123-45-67`. */
export function formatKzPhoneInput(value: string): string {
  const d = normalizeKzPhoneDigits(value);
  if (!d) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  if (d.length <= 8) return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 8)}-${d.slice(8, 10)}`;
}

const nameSchema = z
  .string()
  .trim()
  .max(60, "Имя слишком длинное (макс. 60 символов)");

const kzPhoneSchema = z
  .string()
  .transform((val) => val.trim())
  .refine((val) => normalizeKzPhoneDigits(val).length === 10, {
    message: "Введите 10 цифр номера после +7",
  });

export const contactFormSchema = z.object({
  name: nameSchema,
  phone: kzPhoneSchema,
  objectType: z.enum(OBJECT_TYPES),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const calculatorLeadSchema = z.object({
  name: nameSchema,
  phone: kzPhoneSchema,
  visitDay: z.enum(VISIT_DAYS),
});

export type CalculatorLeadValues = z.infer<typeof calculatorLeadSchema>;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Здравствуйте! Хочу проконсультироваться по ремонту в Алматы (пишу с сайта coolstroy.kz).";

export function buildWhatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `${CONTACTS.whatsappLink}?text=${encodeURIComponent(message)}`;
}
