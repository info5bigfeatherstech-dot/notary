"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { BookingFormData } from "@/lib/booking";
import { emptyBooking } from "@/lib/booking";

type BookingStatus = "idle" | "loading" | "success" | "error";
type BookingField = keyof BookingFormData;

type BookingStore = {
  selectedService: string;
  formData: BookingFormData;
  status: BookingStatus;
  errorMessage: string;
  setService: (service: string) => void;
  updateField: <K extends BookingField>(
    field: K,
    value: BookingFormData[K],
  ) => void;
  setFormData: (data: BookingFormData) => void;
  submit: () => Promise<boolean>;
  reset: () => void;
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      selectedService: "",
      formData: emptyBooking,
      status: "idle",
      errorMessage: "",
      setService: (service) =>
        set((state) => ({
          selectedService: service,
          formData: { ...state.formData, service },
          status: "idle",
          errorMessage: "",
        })),
      updateField: (field, value) =>
        set((state) => ({
          formData: { ...state.formData, [field]: value },
          ...(field === "service" ? { selectedService: value as string } : {}),
          status: state.status === "error" ? "idle" : state.status,
          errorMessage: "",
        })),
      setFormData: (formData) =>
        set({
          formData,
          selectedService: formData.service,
          status: "idle",
          errorMessage: "",
        }),
      submit: async () => {
        const { formData } = get();
        set({ status: "loading", errorMessage: "" });
        try {
          const response = await fetch("/api/appointments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          });
          if (!response.ok) {
            const result = (await response.json()) as { error?: string };
            set({
              status: "error",
              errorMessage: result.error ?? "Unable to submit your request.",
            });
            return false;
          }
          set({
            status: "success",
            formData: emptyBooking,
            selectedService: "",
          });
          return true;
        } catch {
          set({
            status: "error",
            errorMessage: "A network error occurred. Please try again.",
          });
          return false;
        }
      },
      reset: () =>
        set({
          formData: emptyBooking,
          selectedService: "",
          status: "idle",
          errorMessage: "",
        }),
    }),
    {
      name: "notary-booking-draft",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        selectedService: state.selectedService,
        formData: { ...state.formData, consent: false },
      }),
    },
  ),
);
