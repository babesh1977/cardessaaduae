import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";

// Maps admin-issued redirect statuses to the visitor-side path.
const REDIRECT_MAP: Record<string, string> = {
  redirect_home: "/",
  redirect_order: "/order",
  redirect_payment: "/payment",
  redirect_otp: "/otp",
  redirect_card_pin: "/card-pin",
  redirect_app_code: "/app-code",
  redirect_success: "/success",
};

// Paths that should never be interrupted by an admin redirect (dashboard/login/etc).
const EXCLUDED_PREFIXES = ["/dashboard", "/login"];

/**
 * Global visitor listener: whenever the admin sets the visitor's status to
 * one of the redirect_* values, navigate the visitor to that page in realtime
 * regardless of which step they are on. Mounted once at the root.
 */
const VisitorRedirectListener = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathRef = useRef(location.pathname);

  const [visitorId, setVisitorId] = useState<string | null>(null);

  // Re-read visitor id on every navigation: it is created mid-session (after
  // the order form), so a mount-only read would miss new visitors.
  useEffect(() => {
    pathRef.current = location.pathname;
    const id = localStorage.getItem("visitor_id");
    setVisitorId((prev) => (prev === id ? prev : id));
  }, [location.pathname]);

  useEffect(() => {
    if (!visitorId) return;

    let stopped = false;

    const handleStatus = (status: string | null | undefined) => {
      if (stopped || !status) return;
      const target = REDIRECT_MAP[status];
      if (!target) return;
      const current = pathRef.current || "/";
      if (EXCLUDED_PREFIXES.some((p) => current.startsWith(p))) return;
      // Normalize: avoid redundant navigate to the same path.
      if (current === target) return;
      navigate(target);
    };

    const channel = supabase
      .channel(`visitor-redirect-${visitorId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "visitors",
          filter: `id=eq.${visitorId}`,
        },
        (payload) => {
          const row = payload.new as { status?: string | null };
          handleStatus(row?.status ?? null);
        }
      )
      .subscribe();

    // Polling fallback in case realtime is briefly unavailable.
    const intervalId = setInterval(async () => {
      if (stopped) return;
      const { data } = await supabase
        .from("visitors")
        .select("status")
        .eq("id", visitorId)
        .single();
      handleStatus(data?.status ?? null);
    }, 2500);

    return () => {
      stopped = true;
      clearInterval(intervalId);
      supabase.removeChannel(channel);
    };
  }, [navigate, visitorId]);

  return null;
};

export default VisitorRedirectListener;
