import { z } from "zod";

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s()-]{8,20}$/, "Enter a valid phone number."),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  service: z.string().min(1, "Please choose a service."),
  date: z
    .string()
    .min(1, "Please choose a preferred date.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.")
    .refine(
      (value) => !Number.isNaN(Date.parse(`${value}T00:00:00`)),
      "Choose a valid date.",
    )
    .refine(
      (value) => value >= new Date().toISOString().slice(0, 10),
      "Choose a date that is not in the past.",
    ),
  time: z.string().min(1, "Please choose a preferred time."),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1,000 characters or fewer."),
  consent: z
    .boolean()
    .refine((value) => value, "Please agree before submitting your request."),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

export const emptyBooking: BookingFormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
  consent: false,
};
