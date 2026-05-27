"use client";

export type AcadsUser = {
  name: string;
  email: string;
  major: string;
};

const USER_KEY = "acads:user";
const OWNED_KEY = "acads:owned-courses";
const CHANGE_EVENT = "acads-storage-change";

function notifyStorageChange() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToAcadsStorage(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getUserSnapshot() {
  return window.localStorage.getItem(USER_KEY);
}

export function getOwnedSnapshot() {
  return window.localStorage.getItem(OWNED_KEY) ?? "[]";
}

export function getUser(): AcadsUser | null {
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AcadsUser) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: AcadsUser) {
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyStorageChange();
}

export function clearUser() {
  window.localStorage.removeItem(USER_KEY);
  notifyStorageChange();
}

export function getOwnedCourses(): string[] {
  try {
    const raw = window.localStorage.getItem(OWNED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function ownsCourse(courseId: string) {
  return getOwnedCourses().includes(courseId);
}

export function markCourseOwned(courseId: string) {
  const owned = new Set(getOwnedCourses());
  owned.add(courseId);
  window.localStorage.setItem(OWNED_KEY, JSON.stringify(Array.from(owned)));
  notifyStorageChange();
}
