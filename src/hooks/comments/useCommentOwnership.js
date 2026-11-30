import { useSyncExternalStore } from "react";

// === LOCAL STORAGE KEY ===
const STORAGE_KEY = "askexperts-owned-comments";
const STORAGE_EVENT = "comment-ownership-changed";

// === SUBSCRIBE ===

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

// === GET SNAPSHOT ===

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) || "[]";
}

// === SERVER SNAPSHOT ===

function getServerSnapshot() {
  return "[]";
}

// === CUSTOM HOOK ===
export function useCommentOwnership() {
  const storedComments = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const ownedComments = JSON.parse(storedComments);

  // === SAVE OWNERSHIP ===
  function saveOwnership(commentId) {
    const currentComments = JSON.parse(getSnapshot());

    const updatedComments = [
      ...new Set([...currentComments, commentId]),
    ];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedComments)
    );

    window.dispatchEvent(new Event(STORAGE_EVENT));
  }

  // === REMOVE OWNERSHIP ===
  function removeOwnership(commentId) {
    const currentComments = JSON.parse(getSnapshot());

    const updatedComments = currentComments.filter(
      (id) => id !== commentId
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedComments)
    );

    window.dispatchEvent(new Event(STORAGE_EVENT));
  }

  // === CHECK OWNERSHIP ===
  function isOwner(commentId) {
    return ownedComments.includes(commentId);
  }


  return {
    saveOwnership,
    removeOwnership,
    isOwner,
  };
}