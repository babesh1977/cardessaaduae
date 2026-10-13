import { useCallback, useRef, useState } from "react";
import { useNavigate } from "@/lib/router";
import type { LucideIcon } from "lucide-react";

export type TransitionConfig = {
  title: string;
  subtitle?: string;
  icon: LucideIcon;
};

/**
 * شاشة انتقال بين الصفحات — تُعرض 1.5 ثانية قبل التنقل الفعلي.
 * الاستخدام: const { startTransition, transitionOverlay } = usePageTransition();
 * startTransition("/order", { title, subtitle, icon });
 */
export const usePageTransition = (duration = 1500) => {
  const navigate = useNavigate();
  const [config, setConfig] = useState<TransitionConfig | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startTransition = useCallback(
    (to: string, cfg: TransitionConfig) => {
      if (timerRef.current) return; // منع التكرار
      setConfig(cfg);
      timerRef.current = setTimeout(() => {
        navigate(to);
      }, duration);
    },
    [navigate, duration],
  );

  const transitionOverlay = config ? <PageTransitionOverlay config={config} duration={duration} /> : null;

  return { startTransition, transitionOverlay };
};

const PageTransitionOverlay = ({ config, duration }: { config: TransitionConfig; duration: number }) => {
  const Icon = config.icon;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/95 backdrop-blur-md animate-fade-in px-4">
      <div className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-8 text-center w-full max-w-sm">
        <div className="relative mx-auto mb-5 w-20 h-20">
          <div className="absolute inset-0 rounded-full bg-gold/15 animate-ping" style={{ animationDuration: "1.2s" }} />
          <div className="relative w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold animate-[scale-in_0.3s_ease-out]">
            <Icon className="h-9 w-9 text-accent-foreground" />
          </div>
        </div>
        <h2 className="text-lg sm:text-xl font-black text-foreground mb-2 leading-snug">{config.title}</h2>
        {config.subtitle && (
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{config.subtitle}</p>
        )}
        {/* شريط تقدم بمدة الانتقال */}
        <div className="mt-4 h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-gold"
            style={{ animation: `transition-progress ${duration}ms linear forwards` }}
          />
        </div>
        <div className="mt-4 flex items-center justify-center gap-1">
          <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: "0s" }} />
          <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: "0.2s" }} />
          <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>
      <style>{`@keyframes transition-progress { from { width: 0%; } to { width: 100%; } }`}</style>
    </div>
  );
};

export default PageTransitionOverlay;
