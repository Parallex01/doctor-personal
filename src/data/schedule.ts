export const consultationTypes = [
  {
    id: "clinic",
    label: "Clinic Consultation",
    description: "Visit the clinic in person",
  },
  {
    id: "online",
    label: "Online Consultation",
    description: "Consult through a video call",
  },
] as const;

export const clinicTimeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
];

export const onlineTimeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
];

export const unavailableSlots = [
  "10:30 AM",
  "04:30 PM",
];

export const closedDays = [0];