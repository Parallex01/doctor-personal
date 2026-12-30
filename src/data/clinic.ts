export const clinic = {
  name: "Arjun Mehra Clinic",

  address: "Clinic address to be provided",

  phone: "",
  email: "",

  isDemo: true,

  description:
    "A welcoming healthcare environment designed around patient comfort, professional consultations and continued care.",

  hours: [
    {
      day: "Monday – Saturday",
      time: "9:00 AM – 7:00 PM",
      closed: false,
    },
    {
      day: "Sunday",
      time: "Closed",
      closed: true,
    },
  ],

  images: {
    reception: "/images/clinic/reception.webp",
    consultationRoom:
      "/images/clinic/consultation-room.webp",
    exterior: "/images/clinic/clinic-exterior.webp",
  },

  mapsUrl: "",
  mapsEmbedUrl: "",
};

export const clinicGallery = [
  {
    id: "reception",
    title: "Reception & Waiting Area",
    description:
      "A welcoming space designed for patient comfort.",
    image: clinic.images.reception,
  },
  {
    id: "consultation",
    title: "Consultation Room",
    description:
      "A private environment for medical consultations.",
    image: clinic.images.consultationRoom,
  },
  {
    id: "exterior",
    title: "Clinic Entrance",
    description:
      "An approachable entrance to your healthcare destination.",
    image: clinic.images.exterior,
  },
];