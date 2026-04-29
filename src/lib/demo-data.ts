import type { Alert, EvacuationCenter, FloodReport } from "./types";

export const demoAlerts: Alert[] = [
  {
    id: "alert-1",
    title: "Moderate flood watch",
    message: "Avoid low-lying roads near the river. Prepare go bags and monitor community updates.",
    severity: "medium",
    barangay: "Baan Riverside",
    created_at: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
  },
  {
    id: "alert-2",
    title: "Evacuation center ready",
    message: "Butuan City School Gym is open for temporary shelter and relief coordination.",
    severity: "low",
    barangay: "Libertad",
    created_at: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
  },
];

export const demoReports: FloodReport[] = [
  {
    id: "rep-1",
    barangay: "Baan Riverside",
    street: "Riverbank Road",
    water_level: "ankle_deep",
    urgency: "medium",
    notes: "Water is rising slowly; tricycles still passing but pedestrians are avoiding the area.",
    status: "verified",
    created_at: new Date(Date.now() - 1000 * 60 * 17).toISOString(),
    reporter_name: "Community volunteer",
  },
  {
    id: "rep-2",
    barangay: "Libertad",
    street: "Market access road",
    water_level: "knee_deep",
    urgency: "high",
    notes: "Students and vendors need a safer route; vehicles are turning back.",
    status: "new",
    created_at: new Date(Date.now() - 1000 * 60 * 44).toISOString(),
    reporter_name: "Resident",
  },
  {
    id: "rep-3",
    barangay: "Ampayon",
    street: "National highway shoulder",
    water_level: "ankle_deep",
    urgency: "low",
    notes: "Drainage is slow; passable for now.",
    status: "resolved",
    created_at: new Date(Date.now() - 1000 * 60 * 170).toISOString(),
    reporter_name: "Barangay watcher",
  },
];

export const demoCenters: EvacuationCenter[] = [
  {
    id: "center-1",
    name: "Butuan City School Gym",
    barangay: "Libertad",
    address: "Main campus gymnasium",
    capacity: 420,
    contact: "City DRRMO Desk",
    status: "open",
  },
  {
    id: "center-2",
    name: "Barangay Ampayon Covered Court",
    barangay: "Ampayon",
    address: "Covered court near barangay hall",
    capacity: 260,
    contact: "Barangay Response Team",
    status: "near_capacity",
  },
  {
    id: "center-3",
    name: "Baan Riverside Multi-Purpose Hall",
    barangay: "Baan Riverside",
    address: "Multi-purpose hall",
    capacity: 180,
    contact: "Barangay Hotline",
    status: "open",
  },
];
