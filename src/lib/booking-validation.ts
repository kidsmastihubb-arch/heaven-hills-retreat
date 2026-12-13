import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(1, "Please enter a phone number.")
  .max(24, "Please enter a shorter phone number.")
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return /^[+()\d\s-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
  }, "Enter a valid phone number.");

export const bookingEnquirySchema = z
  .object({
    guestName: z
      .string()
      .trim()
      .min(1, "Please enter your name.")
      .max(100, "Name must be 100 characters or fewer."),
    phone: phoneSchema,
    checkIn: z.iso.date(),
    checkOut: z.iso.date(),
    adults: z.coerce.number().int().min(1, "At least one adult is required."),
    children: z.coerce.number().int().min(0, "Enter zero or more children."),
    roomType: z.union([z.literal("Deluxe Room"), z.literal("Superior Deluxe Room")]),
    message: z.string().trim().max(600, "Please keep your message under 600 characters."),
  })
  .superRefine((booking, context) => {
    if (booking.checkIn >= booking.checkOut) {
      context.addIssue({
        code: "custom",
        message: "Check-out must be after check-in.",
        path: ["checkOut"],
      });
    }
  });

export type BookingEnquiry = z.infer<typeof bookingEnquirySchema>;

export function buildWhatsAppEnquiryUrl(booking: BookingEnquiry): string {
  const message = [
    "Hello Hotel Heaven Hills, I would like to enquire about a stay.",
    "",
    `Guest name: ${booking.guestName}`,
    `Phone number: ${booking.phone}`,
    `Check-in: ${booking.checkIn}`,
    `Check-out: ${booking.checkOut}`,
    `Adults: ${booking.adults}`,
    `Children: ${booking.children}`,
    `Room type: ${booking.roomType}`,
    `Additional message: ${booking.message || "None"}`,
    "",
    "Please confirm availability and details directly. This is an enquiry, not a confirmed booking.",
  ].join("\n");

  return `https://wa.me/918694000751?text=${encodeURIComponent(message)}`;
}
