"use client";

import { useMemo } from "react";

import {
  format,
  addDays,
  startOfDay,
  parse,
  isValid,
} from "date-fns";

import {
  clinicTimeSlots,
  onlineTimeSlots,
  unavailableSlots,
  closedDays,
} from "@/data/schedule";

import type {
  ConsultationType,
} from "@/types/appointment";

import {
  useAppointmentStore,
} from "@/store/useAppointmentStore";

export function useAvailableSlots(
  date: string,
  consultationType: ConsultationType
) {
  const appointments = useAppointmentStore(
    (state) => state.appointments
  );

  return useMemo(() => {
    if (!date) return [];

    const selectedDate = parse(
      date,
      "yyyy-MM-dd",
      new Date()
    );

    if (!isValid(selectedDate)) return [];

    const now = new Date();

    const today = startOfDay(now);

    if (
      selectedDate < today ||
      selectedDate > addDays(today, 30) ||
      closedDays.includes(selectedDate.getDay())
    ) {
      return [];
    }

    const slots =
      consultationType === "clinic"
        ? clinicTimeSlots
        : onlineTimeSlots;

    return slots.filter((slot) => {
      if (unavailableSlots.includes(slot)) {
        return false;
      }

      const appointmentTime = parse(
        `${date} ${slot}`,
        "yyyy-MM-dd hh:mm a",
        now
      );

      if (
        date === format(now, "yyyy-MM-dd") &&
        appointmentTime <= now
      ) {
        return false;
      }

      return !appointments.some(
        (appointment) =>
          appointment.date === date &&
          appointment.time === slot &&
          appointment.status !== "cancelled"
      );
    });
  }, [date, consultationType, appointments]);
}