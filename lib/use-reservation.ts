"use client";

import { useCallback, useState } from "react";

/**
 * Reservation hook — prepared for future booking integration.
 *
 * Today this is a no-op stub that simulates a network request so the UI can be
 * built and tested end-to-end. When a real booking provider (e.g. OpenTable,
 * Resy, or a custom backend) is wired up, replace `submitReservation` with the
 * real API call. The component layer does not need to change.
 */

export interface ReservationPayload {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  occasion?: string;
  notes?: string;
}

export type ReservationStatus = "idle" | "submitting" | "success" | "error";

export interface ReservationResult {
  status: ReservationStatus;
  confirmationId: string | null;
  error: string | null;
}

const TIME_SLOTS = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

export const reservationTimeSlots = TIME_SLOTS;

export function useReservation() {
  const [result, setResult] = useState<ReservationResult>({
    status: "idle",
    confirmationId: null,
    error: null,
  });

  const reset = useCallback(() => {
    setResult({ status: "idle", confirmationId: null, error: null });
  }, []);

  const submitReservation = useCallback(
    async (_payload: ReservationPayload): Promise<ReservationResult> => {
      setResult({ status: "submitting", confirmationId: null, error: null });

      try {
        // TODO: Replace with real booking integration.
        // e.g. await fetch("/api/reservations", { method: "POST", body: JSON.stringify(_payload) })
        await new Promise((resolve) => setTimeout(resolve, 900));

        const confirmationId = `BI-${Date.now().toString(36).toUpperCase()}`;
        const next: ReservationResult = {
          status: "success",
          confirmationId,
          error: null,
        };
        setResult(next);
        return next;
      } catch (err) {
        const next: ReservationResult = {
          status: "error",
          confirmationId: null,
          error: err instanceof Error ? err.message : "Something went wrong.",
        };
        setResult(next);
        return next;
      }
    },
    [],
  );

  return { result, submitReservation, reset };
}
