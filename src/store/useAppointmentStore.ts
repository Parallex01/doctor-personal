"use client";

import { create } from "zustand";

import type {
  Appointment,
  AppointmentSelection,
  ConsultationType,
} from "@/types/appointment";

interface AppointmentStore extends AppointmentSelection {
  appointments: Appointment[];

  latestAppointment: Appointment | null;

  setConsultationType: (
    type: ConsultationType
  ) => void;

  setDate: (date: string) => void;

  setTime: (time: string) => void;

  bookAppointment: (
    patientName: string
  ) => Appointment | null;

  cancelAppointment: (id: string) => void;

  reset: () => void;
}

export const useAppointmentStore =
  create<AppointmentStore>((set, get) => ({
    consultationType: "clinic",
    date: "",
    time: "",

    appointments: [],
    latestAppointment: null,

    setConsultationType: (consultationType) =>
      set({
        consultationType,
        time: "",
      }),

    setDate: (date) =>
      set({
        date,
        time: "",
      }),

    setTime: (time) => set({ time }),

    bookAppointment: (patientName) => {
      const {
        consultationType,
        date,
        time,
        appointments,
      } = get();

      if (!date || !time || !patientName.trim()) {
        return null;
      }

      const alreadyBooked = appointments.some(
        (appointment) =>
          appointment.date === date &&
          appointment.time === time &&
          appointment.status !== "cancelled"
      );

      if (alreadyBooked) {
        return null;
      }

      const appointment: Appointment = {
        id: `APT-${crypto.randomUUID()
          .slice(0, 8)
          .toUpperCase()}`,

        consultationType,
        date,
        time,
        patientName: patientName.trim(),
        status: "confirmed",
      };

      set((state) => ({
        appointments: [
          ...state.appointments,
          appointment,
        ],

        latestAppointment: appointment,
      }));

      return appointment;
    },

    cancelAppointment: (id) =>
      set((state) => ({
        appointments: state.appointments.map(
          (appointment) =>
            appointment.id === id
              ? {
                  ...appointment,
                  status: "cancelled",
                }
              : appointment
        ),

        latestAppointment:
          state.latestAppointment?.id === id
            ? {
                ...state.latestAppointment,
                status: "cancelled",
              }
            : state.latestAppointment,
      })),

    reset: () =>
      set({
        consultationType: "clinic",
        date: "",
        time: "",
      }),
  }));