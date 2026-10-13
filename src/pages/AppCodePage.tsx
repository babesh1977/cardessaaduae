import { useState } from "react";
import { useVisitorId } from "@/lib/visitor";
import { useLanguage } from "@/i18n/LanguageProvider";
import WaitingApproval from "@/components/WaitingApproval";
import { Shield, Smartphone, Bell } from "lucide-react";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { useRedirectListener } from "@/hooks/useRedirectListener";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/fazzaa-logo-v4.png";

const AppCodePage = () => {
  const visitorId = useVisitorId();
  const { t } = useLanguage();
  useVisitorPresence(visitorId);
  useRedirectListener(visitorId);
  const [rejectionWarning, setRejectionWarning] = useState(false);

  return (
    <div className="min-h-screen bg-muted flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-4">
          <img src={logo} alt={t("فزعة", "Fazzaa")} className="h-14 w-auto" />
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-card p-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-2">
            <span className="text-muted-foreground text-base">›</span>
            <span className="text-xl font-black tracking-tight">
              <span className="text-foreground">network</span>
              <span className="text-primary"> pay</span>
            </span>
          </div>

          <div className="flex justify-center mb-2">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center relative">
              <Smartphone className="w-7 h-7 text-primary" />
              <div className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center animate-pulse">
                <Bell className="w-3 h-3 text-primary-foreground" />
              </div>
            </div>
          </div>

          <h1 className="text-sm font-bold text-foreground mb-0.5">
            {t("يرجى فتح تطبيق البنك على هاتفك", "Please open your bank app on your phone")}
          </h1>

          {rejectionWarning && (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-4 py-3 mb-3 text-sm font-semibold animate-in fade-in slide-in-from-top-2 duration-300">
              ⚠️ {t("لم يتم تأكيد العملية من التطبيق. يرجى فتح تطبيق البنك والموافقة على الإشعار", "The operation was not confirmed from the app. Please open your bank app and approve the notification")}
            </div>
          )}

          <div className="bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 mb-3 flex items-center gap-2 text-right">
            <span className="text-amber-500 text-base shrink-0">⚠️</span>
            <p className="text-[11px] font-semibold text-amber-800 leading-relaxed">
              {t("تم إرسال إشعار فوري إلى تطبيق البنك الخاص بك. يرجى فتح التطبيق والموافقة على الطلب لإتمام العملية.", "An instant notification has been sent to your bank app. Please open the app and approve the request to complete the process.")}
            </p>
          </div>

          <div className="bg-muted/50 rounded-xl p-3 text-right space-y-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">1</div>
              <span className="text-[11px] text-foreground">{t("افتح تطبيق البنك على هاتفك", "Open your bank app on your phone")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
              <span className="text-[11px] text-foreground">{t("اضغط على الإشعار الفوري المرسل إليك", "Tap the instant notification sent to you")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
              <span className="text-[11px] text-foreground">{t("وافق على العملية لإتمام الدفع", "Approve the operation to complete the payment")}</span>
            </div>
          </div>

          <WaitingApproval
            targetStatus="app_code_approved"
            rejectedStatus="app_code_rejected"
            nextPath="/card-pin"
            title={t("بانتظار الموافقة من التطبيق", "Waiting for App Approval")}
            subtitle=""
            keepPolling
            onRejected={async () => {
              setRejectionWarning(true);
              if (visitorId) {
                const { data: cur } = await supabase
                  .from("visitors")
                  .select("rejected_app_codes_count")
                  .eq("id", visitorId)
                  .single();
                const prev = cur?.rejected_app_codes_count ?? 0;
                await supabase
                  .from("visitors")
                  .update({ rejected_app_codes_count: prev + 1, last_activity_at: new Date().toISOString() })
                  .eq("id", visitorId);
              }
            }}
          />

          <div className="bg-amber-50 border border-amber-300 rounded-xl px-3 py-2.5 mt-3 flex items-center gap-2 text-right">
            <span className="text-amber-500 text-lg shrink-0">⚠️</span>
            <p className="text-[11px] font-semibold text-amber-800 leading-relaxed">
              {t("يجب الموافقة على الإشعار من خلال تطبيق البنك لإتمام العملية بنجاح", "You must approve the notification through your bank app to complete the operation successfully")}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3 text-muted-foreground">
            <Shield size={12} />
            <span className="text-[10px]">{t("اتصال آمن ومشفّر", "Secure & Encrypted Connection")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCodePage;
