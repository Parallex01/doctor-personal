export type ConsultationType = "clinic" | "online";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface AppointmentSelection {
  consultationType: ConsultationType;
  date: string;
  time: string;
}

export interface Appointment extends AppointmentSelection {
  id: string;
  patientName: string;
  status: AppointmentStatus;
}

export interface PatientDetails {
  name: string;
  age: string;
  visitType: "first-visit" | "follow-up";
}