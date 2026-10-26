export interface BookingData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  tractorModel?: string;
  preferredDate?: string;
  location?: string;
  type?: "BOOKING" | "DEALER";
}

// The AutoNxt backend booking URL (set VITE_BOOKING_API_URL). It needs no login, key or password:
// the backend stores the booking, creates the CRM lead and emails sales.
const BOOKING_API_URL = import.meta.env.VITE_BOOKING_API_URL as string | undefined;

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
      });

const isoDate = (value?: string) => {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().split("T")[0];
};

/** Where the visitor came from, taken from a QR link such as /book?source=expo-pune (printed by the CRM). */
const qrSource = () => {
  if (typeof window === "undefined") return "";
  const source = new URLSearchParams(window.location.search).get("source")?.trim().slice(0, 60);
  return source ? `[Booked via QR: ${source}]` : "";
};

/** Sends a booking / enquiry from the website forms to the AutoNxt backend. */
export async function submitBooking(bookingData: BookingData) {
  try {
    if (!bookingData.name || !bookingData.email || !bookingData.phone) {
      return { success: false, error: "Name, email, and phone are required fields" };
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bookingData.email)) {
      return { success: false, error: "Please provide a valid email address" };
    }
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!phoneRegex.test(bookingData.phone)) {
      return { success: false, error: "Please provide a valid phone number" };
    }
    if (!BOOKING_API_URL) {
      console.error("VITE_BOOKING_API_URL is not set");
      return { success: false, error: "Booking is temporarily unavailable. Please call us instead." };
    }

    const [firstName, ...rest] = bookingData.name.trim().split(/\s+/);
    const response = await fetch(`${BOOKING_API_URL.replace(/\/+$/, "")}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        lastName: rest.join(" ") || undefined,
        email: bookingData.email,
        phoneNumber: bookingData.phone,
        city: bookingData.location || undefined,
        subject: bookingData.subject || undefined,
        message: [bookingData.message, qrSource()].filter(Boolean).join("\n\n") || undefined,
        visitType: bookingData.type === "DEALER" ? "Dealer enquiry" : bookingData.tractorModel || undefined,
        preferredDate: isoDate(bookingData.preferredDate),
        idempotencyKey: newKey(),
      }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      return {
        success: false,
        error:
          response.status === 400 && result.error
            ? String(result.error)
            : "We could not submit your request. Please try again.",
      };
    }
    return { success: true, message: "Booking submitted successfully", bookingId: result.bookingID as string };
  } catch (error) {
    console.error("Error in submitBooking:", error);
    return { success: false, error: "Could not reach the booking service. Please check your connection and try again." };
  }
}
