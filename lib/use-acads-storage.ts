"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  AcadsUser,
  getOwnedSnapshot,
  getUserSnapshot,
  subscribeToAcadsStorage,
} from "@/lib/storage";

const noopSubscribe = () => () => undefined;

export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function useAcadsUser() {
  const snapshot = useSyncExternalStore(
    subscribeToAcadsStorage,
    getUserSnapshot,
    () => null,
  );

  return useMemo(() => {
    if (!snapshot) return null;
    try {
      return JSON.parse(snapshot) as AcadsUser;
    } catch {
      return null;
    }
  }, [snapshot]);
}

export function useOwnedCourseIds() {
  const snapshot = useSyncExternalStore(
    subscribeToAcadsStorage,
    getOwnedSnapshot,
    () => "[]",
  );

  return useMemo(() => {
    try {
      return JSON.parse(snapshot) as string[];
    } catch {
      return [];
    }
  }, [snapshot]);
}
