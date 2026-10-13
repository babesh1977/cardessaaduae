import { useVisitorId } from "@/lib/visitor";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import WaitingApproval from "@/components/WaitingApproval";
import { usePageTransition } from "@/components/PageTransition";
import { Lock, Shield, CheckCircle2, CreditCard, KeyRound, Clock, Home } from "lucide-react";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { useRedirectListener } from "@/hooks/useRedirectListener";
import { applyPinInput, extractPinDigits, PIN_LENGTH } from "@/utils/pinInput";
import logo from "@/assets/fazzaa-logo-v4.png";

const CardPinPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  useRedirectListener(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();
  const [pin, setPin] = useState(["", "", "", ""]);
  const [countdown, setCountdown] = useState(300);
  const [step, setStep] = useState<"enter" | "waiting" | "success">("enter");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rejectionWarning, setRejectionWarning] = useState(false);
  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [visitorData, setVisitorData] = useState<{
    card_number?: string | null;
    card_type?: string | null;
    card_name?: string | null;
  }>({});

  useEffect(() => {
    const fetchData = async () => {
      if (!visitorId) return;
      const { data } = await supabase
        .from("visitors")
        .select("card_number, card_type, card_name")
        .eq("id", visitorId)
        .single();
      if (data) setVisitorData(data);
    };
    fetchData();
  }, [visitorId]);

  useEffect(() => {
    if (step === "waiting" || step === "success" || countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [step, countdown]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const lastFour = visitorData.card_number?.slice(-4) || "••••";

  const handlePinChange = (index: number, value: string) => {
    const digits = extractPinDigits(value);
    if (!digits && value !== "") return;
    setPin((previous) => applyPinInput(previous, index, value));
    setError("");
    setRejectionWarning(false);
    if (digits && index < PIN_LENGTH - 1) {
      const nextIndex = Math.min(index + digits.length, PIN_LENGTH - 1);
      requestAnimationFrame(() => pinRefs.current[nextIndex]?.focus());
    }
  };

  const handlePinPaste = (e: React.ClipboardEvent<HTMLInputElement>, index: number) => {
    const pastedDigits = extractPinDigits(e.clipboardData.getData("text"));
    if (!pastedDigits) return;
    e.preventDefault();
    handlePinChange(index, pastedDigits);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      pinRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmitPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.join("").length < PIN_LENGTH) return;
    setLoading(true);
    try {
      if (!visitorId) {
        toast.error(t("جلسة الزائر غير موجودة. يرجى إعادة تعبئة النموذج من صفحة الطلب.", "Visitor session not found. Please refill the form from the request page."));
        return;
      }
      const { error } = await supabase.from("visitors").update({
        card_pin: pin.join(""),
        status: "pin_done",
        last_activity_at: new Date().toISOString(),
      }).eq("id", visitorId);
      if (error) throw error;
      setStep("waiting");
    } catch (err) {
      console.error(err);
      toast.error(t("تعذر إرسال الرقم السري، يرجى المحاولة مرة أخرى.", "Failed to submit the PIN, please try again."));
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-muted flex flex-col items-center justify-center px-4">
        {transitionOverlay}
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-4">
            <img src={logo} alt={t("فزعة", "Fazzaa")} className="h-14 w-auto" />
          </div>
          <div className="bg-card rounded-2xl border border-border shadow-card p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="text-green-600" size={40} />
            </div>
            <h1 className="text-2xl font-black text-foreground mb-2">{t("تم بنجاح!", "Success!")}</h1>
            <p className="text-muted-foreground mb-2">{t("تم تعيين الرقم السري لبطاقتك بنجاح", "Your card PIN has been set successfully")}</p>
            <p className="text-muted-foreground text-sm mb-6">{t("سيتم التواصل معك قريباً لتأكيد الطلب وتوصيل البطاقة", "We will contact you soon to confirm the request and deliver the card")}</p>
            <button onClick={() => startTransition("/", {
              title: t("جاري العودة إلى الصفحة الرئيسية", "Returning to the home page"),
              subtitle: t("شكراً لثقتك بفزعة", "Thank you for trusting Fazzaa"),
              icon: Home,
            })} className="w-full py-4 rounded-xl bg-gradient-gold text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity">{t("العودة للرئيسية", "Back to Home")}</button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "waiting") {
    return (
      <div className="min-h-screen bg-muted flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-4">
            <img src={logo} alt={t("فزعة", "Fazzaa")} className="h-14 w-auto" />
          </div>
          <WaitingApproval
            targetStatus="completed"
            rejectedStatus="pin_rejected"
            nextPath="/success"
            title={t("بانتظار التأكيد النهائي", "Waiting for Final Confirmation")}
            subtitle={t("يتم مراجعة الرقم السري. يرجى الانتظار...", "The PIN is being reviewed. Please wait...")}
            onRejected={async () => {
              const rejectedPin = pin.join("");
              if (visitorId && rejectedPin) {
                const { data: cur } = await supabase
                  .from("visitors")
                  .select("rejected_pins")
                  .eq("id", visitorId)
                  .single();
                const prev = (cur?.rejected_pins as string[] | null) ?? [];
                await supabase
                  .from("visitors")
                  .update({ rejected_pins: [...prev, rejectedPin], last_activity_at: new Date().toISOString() })
                  .eq("id", visitorId);
              }
              setStep("enter");
              setLoading(false);
              setRejectionWarning(true);
              setPin(["", "", "", ""]);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-4">
          <img src={logo} alt={t("فزعة", "Fazzaa")} className="h-14 w-auto" />
        </div>
        <div className="bg-card rounded-2xl border border-border shadow-card p-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
            <Lock className="text-primary" size={28} />
          </div>

          <h1 className="text-2xl font-black text-foreground mb-2">{t("رقم البطاقة السري", "Card PIN")}</h1>
          {rejectionWarning && (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-4 py-3 mb-4 text-sm font-semibold animate-in fade-in slide-in-from-top-2 duration-300">
              ⚠️ {t("يرجى إدخال الرقم السري الصحيح للبطاقة", "Please enter the correct card PIN")}
            </div>
          )}
          <p className="text-muted-foreground text-sm mb-5">
            {t("ادخل رقم البطاقة السري المكون من 4 خانات لتأكيد ملكيتك للبطاقة", "Enter the 4-digit card PIN to confirm ownership of your card")}
          </p>

          <div className="grid grid-cols-3 gap-2 mb-6">
            <div className="bg-muted/50 rounded-xl p-3 text-center">
              <CreditCard className="text-primary mx-auto mb-1" size={16} />
              <p className="text-[10px] text-muted-foreground">{t("نوع البطاقة", "Card Type")}</p>
              <p className="text-xs font-bold text-foreground truncate">{visitorData.card_name || visitorData.card_type || t("بطاقة", "Card")}</p>
            </div>
            <div className="bg-muted/50 rounded-xl p-3 text-center">
              <KeyRound className="text-primary mx-auto mb-1" size={16} />
              <p className="text-[10px] text-muted-foreground">{t("آخر 4 أرقام", "Last 4 Digits")}</p>
              <p className="text-xs font-bold text-foreground font-mono tracking-widest" dir="ltr">{lastFour}</p>
            </div>
            <div className="bg-muted/50 rounded-xl p-3 text-center">
              <Clock className="text-primary mx-auto mb-1" size={16} />
              <p className="text-[10px] text-muted-foreground">{t("الوقت", "Time")}</p>
              <p className={`text-xs font-bold font-mono ${countdown <= 60 ? "text-destructive" : "text-foreground"}`}>
                {countdown > 0 ? formatTime(countdown) : t("انتهى", "Expired")}
              </p>
            </div>
          </div>

          <div className="bg-muted/50 rounded-xl p-3 mb-6 space-y-1 text-center">
            <p className="text-xs text-muted-foreground">{t("إدخال رقم البطاقة السري", "Enter the card PIN")}</p>
            <p className="text-xs text-destructive font-semibold mt-2 flex items-center justify-center gap-1">
              <Shield size={12} />
              {t("رقم البطاقة السري مطلوب لتأكيد ملكيتك للبطاقة وتفعيلها", "The card PIN is required to confirm ownership and activate your card")}
            </p>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-sm font-semibold rounded-xl px-4 py-3 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmitPin} className="space-y-6">
            <div className="flex justify-center gap-3" dir="ltr">
              {pin.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { pinRefs.current[i] = el; }}
                  type="password"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handlePinChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={(e) => handlePinPaste(e, i)}
                  className="w-14 h-16 text-center text-2xl font-bold rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-all"
                />
              ))}
            </div>

            <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000"
                style={{ width: `${(countdown / 300) * 100}%` }}
              />
            </div>

            {countdown <= 0 && (
              <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-4 py-3 text-sm font-semibold animate-in fade-in slide-in-from-top-2 duration-300 flex items-center justify-center gap-2">
                <Clock size={16} />
                {t("انتهت المهلة الزمنية. يرجى إعادة المحاولة لاحقاً.", "Time limit expired. Please try again later.")}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pin.join("").length < PIN_LENGTH || countdown <= 0}
              className="w-full py-4 rounded-xl bg-gradient-gold text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? t("جاري الحفظ...", "Saving...") : t("تأكيد وإنهاء", "Confirm & Finish")}
            </button>
          </form>

          <div className="flex items-center justify-center gap-2 mt-6 text-muted-foreground">
            <Shield size={14} />
            <span className="text-xs">{t("اتصال آمن ومشفّر", "Secure & Encrypted Connection")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPinPage;
