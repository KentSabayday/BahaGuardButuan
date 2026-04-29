export type ReportStatus = "new" | "verified" | "resolved";
export type Urgency = "low" | "medium" | "high";

export type FloodReport = {
  id: string;
  barangay: string;
  street: string;
  water_level: string;
  urgency: Urgency;
  notes: string;
  photo_url?: string | null;
  status: ReportStatus;
  created_at: string;
  reporter_name?: string | null;
};

export type EvacuationCenter = {
  id: string;
  name: string;
  barangay: string;
  address: string;
  capacity: number;
  contact: string;
  status: "open" | "near_capacity" | "closed";
};

export type Alert = {
  id: string;
  title: string;
  message: string;
  severity: Urgency;
  barangay: string | null;
  created_at: string;
};
