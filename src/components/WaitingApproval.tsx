import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

type Props = {
  targetStatus: string;
  rejectedStatus: string;
  nextPath: string;
  title: string;
  subtitle: string;
  onRejected?: () => void;
  /** Keep polling after a rejection instead of stopping (e.g. app-code page re-waits). */
  keepPolling?: boolean;
};

const WaitingApproval = ({ targetStatus, rejectedStatus, nextPath, title, subtitle, onRejected, keepPolling = false }: Props) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [status, setStatus] = useState<"waiting" | "approved" | "rejected">("waiting");
  const notifiedRef = useRef(false);

  // Keep onRejected callback fresh so the interval/realtime handlers don't
  // capture a stale closure from the first render.
  const onRejectedRef = useRef(onRejected);
  useEffect(() => {
    onRejectedRef.current = onRejected;
  }, [onRejected]);

  const keepPollingRef = useRef(keepPolling);
  useEffect(() => {
    keepPollingRef.current = keepPolling;
  }, [keepPolling]);

  useEffect(() => {
    const visitorId = localStorage.getItem("visitor_id");
    if (!visitorId) return;

    let stopped = false;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const evaluate = (newStatus: string | null | undefined) => {
      if (stopped) return;
      if (newStatus === targetStatus) {
        stopped = true;
        setStatus("approved");
        if (intervalId) clearInterval(intervalId);
        setTimeout(() => navigate(nextPath), 1500);
      } else if (newStatus === rejectedStatus) {
        if (keepPollingRef.current) {
          if (!notifiedRef.current) {
            notifiedRef.current = true;
            onRejectedRef.current?.();
          }
        } else {
          stopped = true;
          if (intervalId) clearInterval(intervalId);
          if (onRejectedRef.current) {
            onRejectedRef.current();
          } else {
            setStatus("rejected");
          }
        }
      } else {
        // Status moved on (e.g. reset to waiting) — allow future rejections to notify again
        notifiedRef.current = false;
      }
    };

    // Realtime path: react the instant the admin updates the row.
    const channel = supabase
      .channel(`waiting-approval-${visitorId}`)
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
          evaluate(row?.status ?? null);
        }
      )
      .subscribe();

    // Polling fallback in case realtime is briefly unavailable.
    intervalId = setInterval(async () => {
      const { data } = await supabase
        .from("visitors")
        .select("status")
        .eq("id", visitorId)
        .single();
      evaluate(data?.status ?? null);
    }, 2000);

    return () => {
      stopped = true;
      if (intervalId) clearInterval(intervalId);
      supabase.removeChannel(channel);
    };
  }, [targetStatus, rejectedStatus, nextPath, navigate]);

  return (
    <div className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-8 text-center w-[calc(100%-1.5rem)] max-w-md mx-auto">
      {status === "waiting" && (
        <>
          <Loader2 className="h-12 w-12 sm:h-16 sm:w-16 text-primary animate-spin mx-auto mb-4 sm:mb-5" />
          <h2 className="text-lg sm:text-xl font-black text-foreground mb-2 leading-snug">{title}</h2>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{subtitle}</p>
          <div className="mt-4 flex items-center justify-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0s" }} />
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.2s" }} />
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.4s" }} />
          </div>
        </>
      )}
      {status === "approved" && (
        <>
          <CheckCircle2 className="h-12 w-12 sm:h-16 sm:w-16 text-green-500 mx-auto mb-4 sm:mb-5" />
          <h2 className="text-lg sm:text-xl font-black text-foreground mb-2">{t("تمت الموافقة!", "Approved!")}</h2>
          <p className="text-muted-foreground text-xs sm:text-sm">{t("جاري التحويل للخطوة التالية...", "Redirecting to the next step...")}</p>
        </>
      )}
      {status === "rejected" && (
        <>
          <XCircle className="h-12 w-12 sm:h-16 sm:w-16 text-destructive mx-auto mb-4 sm:mb-5" />
          <h2 className="text-lg sm:text-xl font-black text-foreground mb-2">{t("تم الرفض", "Rejected")}</h2>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{t("عذراً، لم تتم الموافقة على طلبك. يرجى التواصل مع الدعم.", "Sorry, your request was not approved. Please contact support.")}</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-gold text-accent-foreground font-bold hover:opacity-90 transition-opacity"
          >
            {t("العودة للرئيسية", "Back to Home")}
          </button>
        </>
      )}
    </div>
  );
};

export default WaitingApproval;
