import { useEffect, useRef } from "react";
import { useLocation } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import type { RealtimeChannel } from "@supabase/supabase-js";

const pageLabels: Record<string, string> = {
  "/": "الصفحة الرئيسية",
  "/order": "صفحة الطلب",
  "/checkout": "صفحة ملخص الطلب",
  "/payment": "صفحة الدفع",
  "/otp": "صفحة التحقق OTP",
  "/card-pin": "صفحة الرقم السري",
  "/success": "صفحة النجاح",
  "/app-code": "صفحة كود التطبيق",
  "/terms": "صفحة الشروط والأحكام",
  "/privacy": "صفحة سياسة الخصوصية",
};

const getLabel = (pathname: string) => {
  if (pageLabels[pathname]) return pageLabels[pathname];
  if (pathname.startsWith("/cards/")) return "صفحة تفاصيل البطاقة";
  return pathname;
};

type CountryInfo = { country: string; countryCode: string };

/**
 * Tracks visitor presence: keeps one channel per visitor and re-tracks
 * when the route changes so the dashboard sees an accurate live page
 * without a disconnect/reconnect flicker on every navigation.
 */
export const useVisitorPresence = (visitorId: string | null) => {
  const location = useLocation();
  const channelRef = useRef<RealtimeChannel | null>(null);
  const countryRef = useRef<CountryInfo>({ country: "غير معروف", countryCode: "" });
  const subscribedRef = useRef(false);

  // One channel per visitor id. Torn down only when the visitor changes or the app unmounts.
  useEffect(() => {
    if (!visitorId) return;

    subscribedRef.current = false;
    const channel = supabase.channel("visitors-presence", {
      config: { presence: { key: visitorId } },
    });
    channelRef.current = channel;

    const fetchCountry = async (): Promise<CountryInfo> => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        return { country: data.country_name || "غير معروف", countryCode: data.country_code || "" };
      } catch {
        return { country: "غير معروف", countryCode: "" };
      }
    };

    const trackNow = async () => {
      const { country, countryCode } = countryRef.current;
      await channel.track({
        visitor_id: visitorId,
        online_at: new Date().toISOString(),
        current_page: location.pathname,
        page_label: getLabel(location.pathname),
        country,
        country_code: countryCode,
      });
    };

    channel.subscribe(async (status) => {
      if (status !== "SUBSCRIBED") return;
      subscribedRef.current = true;
      if (!countryRef.current.countryCode) {
        countryRef.current = await fetchCountry();
      }
      await trackNow();
    });

    return () => {
      subscribedRef.current = false;
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, [visitorId]);

  // Re-track (without rebuilding the channel) whenever the route changes.
  useEffect(() => {
    const channel = channelRef.current;
    if (!visitorId || !channel || !subscribedRef.current) return;
    const { country, countryCode } = countryRef.current;
    channel.track({
      visitor_id: visitorId,
      online_at: new Date().toISOString(),
      current_page: location.pathname,
      page_label: getLabel(location.pathname),
      country,
      country_code: countryCode,
    });
  }, [location.pathname, visitorId]);
};
