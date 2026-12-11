
"use client";

import { useMemo, useSyncExternalStore } from "react";

import { DEMO_STORAGE_KEY } from "@/lib/demoStorage";

// === DEMO CONFIG ===

const DEMO_EVENT_ID = "demo-event";

const DEMO_RESERVED_TABLES = [3, 8, 13];

// === DEMO RESERVATIONS SNAPSHOT ===

function getDemoReservationsSnapshot() {
  if (typeof window === "undefined") {
    return "[]";
  }

  try {
    const stored = localStorage.getItem(DEMO_STORAGE_KEY);

    const reservations = stored
      ? JSON.parse(stored)
      : [];

    if (!Array.isArray(reservations)) {
      throw new Error("Invalid demo reservation data.");
    }

    const exampleReservations = DEMO_RESERVED_TABLES.map(
      (tableId) => ({
        id: `demo-example-${tableId}`,
        eventId: DEMO_EVENT_ID,
        table: String(tableId),
        isDemo: true,
      })
    );

    return JSON.stringify([
      ...exampleReservations,
      ...reservations,
    ]);
  } catch (error) {
    console.error("Could not load demo reservations:", error);

    return JSON.stringify(
      DEMO_RESERVED_TABLES.map((tableId) => ({
        id: `demo-example-${tableId}`,
        eventId: DEMO_EVENT_ID,
        table: String(tableId),
        isDemo: true,
      }))
    );
  }
}

// === SUBSCRIBE TO DEMO RESERVATIONS ===

function subscribeToDemoReservations(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener(
    "storage",
    callback
  );

  window.addEventListener(
    "demo-reservations-change",
    callback
  );

  return () => {
    window.removeEventListener(
      "storage",
      callback
    );

    window.removeEventListener(
      "demo-reservations-change",
      callback
    );
  };
}

// === RESERVATION STATE ===

export default function useEventReservations(
  eventId,
  initialReservations = []
) {
  const demoSnapshot = useSyncExternalStore(
    subscribeToDemoReservations,
    getDemoReservationsSnapshot,
    () => "[]"
  );

  const demoReservations = useMemo(
    () => JSON.parse(demoSnapshot),
    [demoSnapshot]
  );

  const isDemo = eventId === DEMO_EVENT_ID;

  const reservations = isDemo
    ? demoReservations
    : initialReservations;

  const isLoaded = Boolean(eventId) &&
    Array.isArray(reservations);

  const occupiedTableIds = isLoaded
    ? [
        ...new Set(
          reservations
            .map((reservation) => Number(reservation.table))
            .filter(Number.isFinite)
        ),
      ]
    : [];

  function refreshReservations() {
    if (isDemo && typeof window !== "undefined") {
      window.dispatchEvent(
        new Event("demo-reservations-change")
      );
    } else {
      window.location.reload();
    }
  }

  return {
    reservations,
    occupiedTableIds,
    loading: false,
    error: "",
    isLoaded,
    refreshReservations,
  };
}

