import { useEffect, useState } from "react";

/** SSR-safe read of the stored visitor id. */
export function getVisitorId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("visitor_id");
}

/** Returns the stored visitor id once the component has mounted in the browser. */
export function useVisitorId(): string | null {
  const [visitorId, setVisitorId] = useState<string | null>(null);
  useEffect(() => {
    setVisitorId(getVisitorId());
  }, []);
  return visitorId;
}
