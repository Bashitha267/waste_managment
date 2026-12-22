import { z } from "zod";

export const serviceOptions = ["Healthcare/Surgical", "Industrial", "Commercial", "Other"] as const;
export const frequencyOptions = ["Daily", "Weekly", "Fortnightly", "Monthly", "On demand", "To be discussed"] as const;
export const unitOptions = ["kg", "MT"] as const;

const oneLine = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters`).regex(/^[^\r\n]*$/, "Use a single line");
const required = (label: string, max = 150) => oneLine(max).min(1, `Enter ${label}`);

export const enquirySchema = z.object({
  organisation: required("your organisation name"),
  contactName: required("a contact person's name"),
  designation: oneLine(100),
  email: z.union([z.literal(""), z.email("Enter a valid email address").max(200)]),
  phone: required("a contact number", 30).regex(/^\+?[\d\s()-]{7,}$/, "Enter a valid phone number"),
  location: required("the collection location", 250),
  service: z.enum(serviceOptions, "Choose a service"),
  wasteCategory: oneLine(300),
  quantity: z.union([z.literal(""), z.string().regex(/^\d+(\.\d+)?$/, "Enter a number")]),
  unit: z.enum(unitOptions),
  frequency: z.enum(frequencyOptions, "Choose a frequency"),
  message: z.string().trim().max(3000, "Keep this under 3000 characters"),
});
