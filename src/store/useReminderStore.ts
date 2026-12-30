"use client";

import { create } from "zustand";

export interface Reminder {
  id: string;
  title: string;
  time: string;
  completed: boolean;
}

interface ReminderStore {
  reminders: Reminder[];

  addReminder: (
    title: string,
    time: string
  ) => void;

  toggleReminder: (id: string) => void;

  removeReminder: (id: string) => void;

  resetCompleted: () => void;
}

export const useReminderStore =
  create<ReminderStore>((set) => ({
    reminders: [],

    addReminder: (title, time) => {
      if (!title.trim() || !time) return;

      set((state) => ({
        reminders: [
          ...state.reminders,
          {
            id: crypto.randomUUID(),
            title: title.trim(),
            time,
            completed: false,
          },
        ],
      }));
    },

    toggleReminder: (id) =>
      set((state) => ({
        reminders: state.reminders.map((item) =>
          item.id === id
            ? {
                ...item,
                completed: !item.completed,
              }
            : item
        ),
      })),

    removeReminder: (id) =>
      set((state) => ({
        reminders: state.reminders.filter(
          (item) => item.id !== id
        ),
      })),

    resetCompleted: () =>
      set((state) => ({
        reminders: state.reminders.map((item) => ({
          ...item,
          completed: false,
        })),
      })),
  }));