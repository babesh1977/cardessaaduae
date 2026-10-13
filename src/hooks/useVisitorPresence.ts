import { useEffect, useRef, useState } from "react";
import { useLocation } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";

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
  "/about": "صفحة من نحن",
  "/memberships": "أنواع العضويات",
  "/renewal": "تجديد البطاقة",
  "/privacy": "صفحة سياسة الخصوصية",
  "/cards/gold": "صفحة البطاقة الذهبية",
  "/cards/silver": "صفحة البطاقة الفضية",
  "/cards/platinum": "صفحة البطاقة البلاتينية",
  "/cards/seniors": "صفحة بطاقة كبار المواطنين",
  "/cards/golden-visa": "صفحة بطاقة الإقامة الذهبية",
  "/cards/citizen-employees": "صفحة بطاقة المواطنين الموظفين",
  "/cards/resident-employees": "صفحة بطاقة المقيمين الموظفين",
};

const ANON_PRESENCE_KEY = "anon_presence_id";

/** Stable per-browser anonymous id so every visitor is tracked before submitting any info. */
const getOrCreateAnonId = (): string => {
  let id = localStorage.getItem(ANON_PRESENCE_KEY);
  if (!id) {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `anon-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(ANON_PRESENCE_KEY, id);
  }
  return id;
};

/**
 * Tracks visitor presence with current page and country info.
 * Re-tracks on every navigation so the dashboard always shows
 * the visitor's current page in realtime.
 *
 * Visitors who have not submitted any info yet are tracked under a stable
 * anonymous id, so the dashboard can count them as online in realtime.
 * Once the visitor id is created (order form), the presence key switches
 * to the database row id and the anonymous entry is dropped.
 */
export const useVisitorPresence = (visitorId: string | null) => {
  const location = useLocation();
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const countryRef = useRef<{ country: string; countryCode: string }>({ country: "غير معروف", countryCode: "" });
  const subscribedRef = useRef(false);
  const [anonId, setAnonId] = useState<string | null>(null);

  useEffect(() => {
    setAnonId(getOrCreateAnonId());
  }, []);

  const presenceKey = visitorId ?? anonId;

  // Create the channel once per presence key (anonymous id or visitor id)
  useEffect(() => {
    if (!presenceKey) return;

    const channel = supabase.channel("visitors-presence", {
      config: { presence: { key: presenceKey } },
    });
    channelRef.current = channel;
    subscribedRef.current = false;

    const fetchCountry = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        countryRef.current = {
          country: data.country_name || "غير معروف",
          countryCode: data.country_code || "",
        };
      } catch {
        // keep defaults
      }
    };

    channel.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        subscribedRef.current = true;
        await fetchCountry();
        await channel.track({
          visitor_id: visitorId,
          online_at: new Date().toISOString(),
          current_page: location.pathname,
          page_label: pageLabels[location.pathname] || location.pathname,
          country: countryRef.current.country,
          country_code: countryRef.current.countryCode,
        });
      }
    });

    return () => {
      subscribedRef.current = false;
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presenceKey]);

  // Re-track on every page navigation (realtime page update)
  useEffect(() => {
    if (!presenceKey || !subscribedRef.current || !channelRef.current) return;
    channelRef.current.track({
      visitor_id: visitorId,
      online_at: new Date().toISOString(),
      current_page: location.pathname,
      page_label: pageLabels[location.pathname] || location.pathname,
      country: countryRef.current.country,
      country_code: countryRef.current.countryCode,
    });
  }, [presenceKey, visitorId, location.pathname]);
};
