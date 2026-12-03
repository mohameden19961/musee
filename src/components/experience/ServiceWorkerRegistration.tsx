"use client";

import { useEffect, useSyncExternalStore } from "react";
import { WifiOff } from "lucide-react";
import { useMuseum } from "@/components/providers/MuseumProvider";

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

/**
 * Registers public/sw.js in production so visited rooms stay available offline
 * (useful on slow or intermittent connections), and shows a notice when offline.
 * In development any previously installed worker is removed to avoid stale pages.
 */
export function ServiceWorkerRegistration() {
  const { locale } = useMuseum();
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Offline support is a bonus: the museum works without it.
      });
    } else {
      navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
    }
  }, []);

  if (online) return null;

  return (
    <div
      role="status"
      className="fixed left-1/2 top-3 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#D9B66F] bg-[#101827] px-4 py-2 text-[13px] font-semibold text-[#D9B66F] shadow-lg"
    >
      <WifiOff className="h-4 w-4" aria-hidden="true" />
      {locale === "fr"
        ? "Hors connexion : les salles déjà visitées restent ouvertes."
        : "Offline: rooms you already visited stay open."}
    </div>
  );
}
