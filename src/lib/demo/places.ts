import type { ServiceCategory, ServicePlace } from "@/lib/api/schemas";

/**
 * DEMONSTRATION DATA. Positions are approximate and listings are samples for
 * Rajamahendravaram (Rajahmundry); nothing here comes from a government feed.
 */
export type DemoGhat = { ghatId: string; name: string; lat: number; lng: number };

export const DEMO_GHATS: DemoGhat[] = [
  { ghatId: "pushkar", name: "Pushkar Ghat", lat: 17.008, lng: 81.77 },
  { ghatId: "kotilingala", name: "Kotilingala Ghat", lat: 17.019, lng: 81.7745 },
  { ghatId: "markandeya", name: "Markandeya Ghat", lat: 17.0035, lng: 81.7695 },
  { ghatId: "gowthami", name: "Gowthami Ghat", lat: 17.0, lng: 81.769 },
  { ghatId: "saraswati", name: "Saraswati Ghat", lat: 16.9965, lng: 81.77 },
  { ghatId: "padmavathi", name: "Padmavathi Ghat", lat: 17.0105, lng: 81.771 },
  { ghatId: "ttd", name: "TTD Ghat", lat: 17.0125, lng: 81.7718 },
];

export const MAP_CENTER: [number, number] = [17.006, 81.776];

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  food: "Free food centres",
  accommodation: "Accommodation",
  hospital: "Hospitals",
  helpdesk: "Help desks",
  hotel: "Hotels",
  temple: "Temples",
  transport: "Railway & bus stations",
};

function place(
  id: string,
  category: ServiceCategory,
  name: string,
  lat: number,
  lng: number,
  address: string,
  hours: string | null,
  note: string | null,
): ServicePlace {
  return { id, category, name, lat, lng, address, hours, note };
}

export const DEMO_SERVICES: ServicePlace[] = [
  place("food-1", "food", "Annadanam Centre – Pushkar Ghat", 17.0086, 81.7712, "Near Pushkar Ghat entrance", "6:00 am – 10:00 pm", "Sample listing: free meals, drinking water"),
  place("food-2", "food", "Annadanam Centre – Kotilingala", 17.0184, 81.7758, "Kotilingala Ghat road", "7:00 am – 9:00 pm", "Sample listing: free meals, milk for children"),
  place("food-3", "food", "Volunteer Food Camp – Gowthami Ghat", 17.0004, 81.7704, "Opposite Gowthami Ghat", "6:30 am – 9:30 pm", "Sample listing: breakfast and meals"),
  place("acc-1", "accommodation", "Pilgrim Shelter – Arts College Grounds", 17.0052, 81.7835, "Arts College grounds", "Open 24 hours", "Sample listing: free dormitory, lockers"),
  place("acc-2", "accommodation", "Temporary Tent City – Kotilingala", 17.0205, 81.7772, "North of Kotilingala Ghat", "Open 24 hours", "Sample listing: family tents, toilets"),
  place("acc-3", "accommodation", "Choultry – Innespeta", 17.0028, 81.7748, "Innespeta main road", "Check-in until 10:00 pm", "Sample listing: low-cost rooms"),
  place("hos-1", "hospital", "Government General Hospital", 17.0012, 81.7902, "Rajamahendravaram", "Emergency 24 hours", "Approximate position"),
  place("hos-2", "hospital", "First-Aid Post – Pushkar Ghat", 17.0076, 81.7708, "Beside Pushkar Ghat steps", "Open 24 hours", "Sample listing: first aid, ambulance point"),
  place("hos-3", "hospital", "First-Aid Post – Kotilingala Ghat", 17.0188, 81.775, "Kotilingala Ghat entrance", "Open 24 hours", "Sample listing: first aid"),
  place("help-1", "helpdesk", "Help Desk – Pushkar Ghat", 17.0082, 81.7706, "Pushkar Ghat entrance", "Open 24 hours", "Sample listing: lost & found, missing persons"),
  place("help-2", "helpdesk", "Help Desk – Railway Station", 16.9842, 81.783, "Main station concourse", "Open 24 hours", "Sample listing: directions, shuttle information"),
  place("help-3", "helpdesk", "Help Desk – RTC Bus Complex", 17.0038, 81.7958, "Bus complex arrivals", "5:00 am – 11:00 pm", "Sample listing: directions, shuttle information"),
  place("hotel-1", "hotel", "Riverside Lodge (sample)", 17.0062, 81.7728, "Near Godavari bund road", null, "Sample listing, not a real business"),
  place("hotel-2", "hotel", "Station View Residency (sample)", 16.9856, 81.7848, "Near the railway station", null, "Sample listing, not a real business"),
  place("hotel-3", "hotel", "Danavaipeta Comfort Inn (sample)", 17.0048, 81.7868, "Danavaipeta", null, "Sample listing, not a real business"),
  place("temple-1", "temple", "Sri Markandeya Swamy Temple", 17.0038, 81.7702, "Near Markandeya Ghat", "5:00 am – 9:00 pm", "Approximate position and timings"),
  place("temple-2", "temple", "Kotilingeswara Temple", 17.0194, 81.7752, "Kotilingala Ghat", "5:00 am – 9:00 pm", "Approximate position and timings"),
  place("temple-3", "temple", "ISKCON Temple", 16.997, 81.771, "Near Gowthami Ghat", "4:30 am – 8:30 pm", "Approximate position and timings"),
  place("tr-1", "transport", "Rajahmundry Railway Station", 16.9836, 81.7836, "Station road", "Open 24 hours", "Approximate position"),
  place("tr-2", "transport", "Godavari Railway Station", 17.0042, 81.7745, "Near the old bridge", "Open 24 hours", "Approximate position"),
  place("tr-3", "transport", "APSRTC Bus Complex", 17.0035, 81.7965, "Morampudi road side", "Open 24 hours", "Approximate position"),
];
