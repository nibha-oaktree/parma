import { z } from "zod";
import { interests } from "./content";
const optionalText = (max = 200) =>
  z.string().trim().max(max).optional().default("");
const date = z
  .string()
  .refine(
    (v) =>
      !v || (
        /^\d{4}-\d{2}-\d{2}$/.test(v) &&
        !v.startsWith("0000") &&
        Number.isFinite(Date.parse(v)) &&
        new Date(v).toISOString().slice(0, 10) === v
      ),
    "Enter a valid date",
  )
  .optional()
  .default("");
export const inquirySchema = z
  .object({
    channel: z.enum(["contact","hello"]).optional(),
    name: z.string().trim().max(120).optional().default(""),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(254),
    phone: optionalText(40),
    interest: z
      .string()
      .refine((v) => interests.includes(v), "Choose an interest."),
    arrival: date,
    departure: date,
    guests: z
      .string()
      .refine(
        (v) => !v || (/^\d+$/.test(v) && Number(v) > 0 && Number(v) <= 100000),
        "Enter a positive guest count.",
      )
      .optional()
      .default(""),
    accommodation: optionalText(60),
    message: z
      .string()
      .trim()
      .min(1, "Please write a message.")
      .max(6000),
    source: optionalText(),
    consent: z.literal(true, {
      errorMap: () => ({ message: "Please agree to the privacy policy." }),
    }),
    eventType: optionalText(100),
    eventDate: date,
    setting: optionalText(80),
    budget: optionalText(100),
    website: z.string().max(0, "Unable to submit.").optional().default(""),
    startedAt: z.number(),
  })
  .superRefine((v, ctx) => {
    if (v.channel !== "hello" && v.name.length < 2)
      ctx.addIssue({code:"custom",path:["name"],message:"Please enter your full name."});
    if (!v.channel && v.message.length < 20)
      ctx.addIssue({code:"custom",path:["message"],message:"Please share at least 20 characters about your plans."});
  })
  .refine((v) => !v.arrival || !v.departure || v.departure >= v.arrival, {
    path: ["departure"],
    message: "Departure must be on or after arrival.",
  })
  .transform(v => ({ ...v, name: v.channel === "hello" ? "Visitor" : v.name }));
