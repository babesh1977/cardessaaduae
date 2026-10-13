import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";

const redirectMap: Record<string, string> = {
  redirect_app_code: "/app-code",
  redirect_payment: "/payment",
  redirect_otp: "/otp",
  redirect_card_pin: "/card-pin",
  redirect_order: "/order",
  redirect_success: "/success",
  redirect_home: "/",
};

export const useRedirectListener = (visitorId: string | null) => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);

  useEffect(() => {
    pathnameRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    if (!visitorId) return;

    const storageKey = `redirect-last-activity:${visitorId}`;
    let isActive = true;

    const getLastHandledActivity = () => sessionStorage.getItem(storageKey);
    const setLastHandledActivity = (value: string) => {
      sessionStorage.setItem(storageKey, value);
    };

    const handleRedirect = (status: string | null, activityAt: string | null) => {
      if (!status || !activityAt) return;

      const targetPath = redirectMap[status];
      if (!targetPath) return;

      const lastHandledActivity = getLastHandledActivity();
      if (lastHandledActivity === activityAt) return;

      setLastHandledActivity(activityAt);

      if (pathnameRef.current !== targetPath) {
        navigate(targetPath);
      }
    };

    // Fetch current status on mount. If the visitor was already redirected by admin
    // before this page mounted, honour that redirect now instead of silently swallowing it.
    const initialize = async () => {
      if (getLastHandledActivity()) return;
      try {
        const { data, error } = await supabase
          .from("visitors")
          .select("status, last_activity_at")
          .eq("id", visitorId)
          .single();
        if (!isActive || error || !data?.last_activity_at) return;

        const status = data.status ?? null;
        const activityAt = data.last_activity_at;

        if (status && redirectMap[status]) {
          // Pending admin redirect — honour it.
          handleRedirect(status, activityAt);
        } else {
          // No pending redirect — mark this activity as handled so we only react to future ones.
          setLastHandledActivity(activityAt);
        }
      } catch (error) {
        console.error("Redirect init error:", error);
      }
    };

    initialize();

    const channel = supabase
      .channel(`redirect-${visitorId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "visitors",
          filter: `id=eq.${visitorId}`,
        },
        (payload) => {
          const row = payload.new as { status?: string | null; last_activity_at?: string | null };
          handleRedirect(row?.status ?? null, row?.last_activity_at ?? null);
        }
      )
      .subscribe();

    const pollInterval = setInterval(async () => {
      try {
        const { data, error } = await supabase
          .from("visitors")
          .select("status, last_activity_at")
          .eq("id", visitorId)
          .single();

        if (error) return;
        handleRedirect(data?.status ?? null, data?.last_activity_at ?? null);
      } catch (error) {
        console.error("Redirect poll error:", error);
      }
    }, 3000);

    return () => {
      isActive = false;
      supabase.removeChannel(channel);
      clearInterval(pollInterval);
    };
  }, [visitorId, navigate]);
};
