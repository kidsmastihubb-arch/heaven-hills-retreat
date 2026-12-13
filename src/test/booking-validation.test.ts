import { describe, expect, it } from "vitest";

import { bookingEnquirySchema, buildWhatsAppEnquiryUrl } from "@/lib/booking-validation";

const validEnquiry = {
  guestName: "Asha Mehta",
  phone: "+91 98765 43210",
  checkIn: "2027-01-12",
  checkOut: "2027-01-14",
  adults: "2",
  children: "1",
  roomType: "Deluxe Room",
  message: "We would prefer a quiet room.",
};

describe("booking enquiry validation", () => {
  it("accepts complete booking details and converts guest counts to numbers", () => {
    const result = bookingEnquirySchema.safeParse(validEnquiry);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.adults).toBe(2);
      expect(result.data.children).toBe(1);
    }
  });

  it("rejects a checkout date that is not after check-in", () => {
    const result = bookingEnquirySchema.safeParse({ ...validEnquiry, checkOut: "2027-01-12" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "checkOut")).toBe(true);
    }
  });

  it("rejects missing contact details and unsupported room categories", () => {
    const result = bookingEnquirySchema.safeParse({
      ...validEnquiry,
      phone: "",
      roomType: "Suite",
    });

    expect(result.success).toBe(false);
  });

  it("includes every submitted field and states that WhatsApp enquiries are not confirmed bookings", () => {
    const url = new URL(buildWhatsAppEnquiryUrl(bookingEnquirySchema.parse(validEnquiry)));
    const message = url.searchParams.get("text") ?? "";

    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/918694000751");
    expect(message).toContain("Guest name: Asha Mehta");
    expect(message).toContain("Phone number: +91 98765 43210");
    expect(message).toContain("Check-in: 2027-01-12");
    expect(message).toContain("Check-out: 2027-01-14");
    expect(message).toContain("Adults: 2");
    expect(message).toContain("Children: 1");
    expect(message).toContain("Room type: Deluxe Room");
    expect(message).toContain("Additional message: We would prefer a quiet room.");
    expect(message).toContain("not a confirmed booking");
  });
});
