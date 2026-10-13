import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { Users, CreditCard, Clock, ArrowRight, CheckCircle, XCircle, Trash2, Settings, Lock, Bell, LogOut, Volume2, VolumeX, Crown, Award, ShieldCheck, ShoppingBag, Search, Wifi, WifiOff, Globe, MapPin, Smartphone, FileDown, Home, KeyRound, LockKeyhole, ClipboardList, PartyPopper, ChevronDown, Loader2, Hourglass, Eye } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import CreditCard3D from "@/components/CreditCard3D";
import { exportCardsPDF } from "@/utils/exportCardsPDF";
import { getCardFee, RENEWAL_FEE } from "@/lib/pricing";

import type { Database } from "@/integrations/supabase/types";
type Visitor = Database["public"]["Tables"]["visitors"]["Row"];

const cardTypeLabels: Record<string, string> = {
  "gov-employees": "موظفي حكومة دبي",
  retirees: "المتقاعدين",
  "people-of-determination": "أصحاب الهمم",
  seniors: "كبار المواطنين",
  "golden-visa": "الإقامة الذهبية",
  "citizen-employees": "المواطنون الموظفون",
  "resident-employees": "المقيمون الموظفون",
};

const orderTypeLabels: Record<string, string> = {
  "gov-employees": "طلب موظفي حكومة دبي",
  retirees: "طلب المتقاعدين",
  "people-of-determination": "طلب أصحاب الهمم",
  seniors: "طلب كبار المواطنين",
  "golden-visa": "طلب الإقامة الذهبية",
  "citizen-employees": "طلب المواطنين الموظفين",
  "resident-employees": "طلب المقيمين الموظفين",
};

const cardTypeStyles: Record<string, { icon: typeof CreditCard; bg: string; border: string; iconColor: string }> = {
  "gov-employees": { icon: Award, bg: "bg-amber-50", border: "border-amber-300", iconColor: "text-amber-600" },
  retirees: { icon: Crown, bg: "bg-slate-100", border: "border-slate-300", iconColor: "text-slate-600" },
  "people-of-determination": { icon: ShieldCheck, bg: "bg-sky-50", border: "border-sky-300", iconColor: "text-sky-600" },
  seniors: { icon: Crown, bg: "bg-slate-100", border: "border-slate-300", iconColor: "text-slate-600" },
  "golden-visa": { icon: ShoppingBag, bg: "bg-emerald-50", border: "border-emerald-300", iconColor: "text-emerald-600" },
  "citizen-employees": { icon: Award, bg: "bg-teal-50", border: "border-teal-300", iconColor: "text-teal-600" },
  "resident-employees": { icon: ShieldCheck, bg: "bg-indigo-50", border: "border-indigo-300", iconColor: "text-indigo-600" },
};

const DashboardPage = () => {
  const navigate = useNavigate();
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [selected, setSelected] = useState<Visitor | null>(null);
  const [loading, setLoading] = useState(true);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem("dashboard_sound") !== "false";
  });
  const [browserNotifEnabled, setBrowserNotifEnabled] = useState(() => {
    return localStorage.getItem("dashboard_browser_notif") !== "false";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterConnection, setFilterConnection] = useState<"all" | "online" | "offline">("all");
  const [onlineVisitorIds, setOnlineVisitorIds] = useState<Set<string>>(new Set());
  const [visitorPresenceData, setVisitorPresenceData] = useState<Record<string, { current_page?: string; page_label?: string; country?: string; country_code?: string }>>({});
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [redirectConfirm, setRedirectConfirm] = useState<{ visitorId: string; status: string; label: string } | null>(null);
  const [redirectMenuOpen, setRedirectMenuOpen] = useState(false);

  const soundEnabledRef = useRef(soundEnabled);
  const browserNotifEnabledRef = useRef(browserNotifEnabled);
  useEffect(() => { soundEnabledRef.current = soundEnabled; }, [soundEnabled]);
  useEffect(() => { browserNotifEnabledRef.current = browserNotifEnabled; }, [browserNotifEnabled]);

  const sendBrowserNotification = (title: string, body: string) => {
    if (!browserNotifEnabledRef.current || !("Notification" in window) || Notification.permission !== "granted") return;
    new Notification(title, { body, icon: "/favicon.png" });
  };

  const playWaitingAlert = () => {
    if (!soundEnabledRef.current) return;
    try {
      const ctx = new AudioContext();
      const playTone = (freq: number, type: OscillatorType, duration: number, delay: number, gainVal = 0.3) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        osc.type = type;
        gain.gain.value = gainVal;
        const start = ctx.currentTime + delay;
        osc.start(start);
        osc.stop(start + duration);
      };
      playTone(880, "sine", 0.12, 0, 0.25);
      playTone(1100, "sine", 0.15, 0.18, 0.25);
      playTone(1320, "sine", 0.22, 0.38, 0.22);
    } catch (e) { /* audio not supported */ }
  };

  useEffect(() => {
    const fetchVisitors = async () => {
      const { data, error } = await supabase
        .from("visitors")
        .select("*")
        .order("last_activity_at", { ascending: false });
      if (!error && data) setVisitors(data);
      setLoading(false);
    };
    fetchVisitors();

    const channel = supabase
      .channel("visitors-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "visitors" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const newVisitor = payload.new as Visitor;
            setVisitors((prev) => (prev.some((v) => v.id === newVisitor.id) ? prev : [newVisitor, ...prev]));
            toast.info(`🔔 طلب جديد من ${newVisitor.name}`, {
              description: `${cardTypeLabels[newVisitor.card_type] || newVisitor.card_type} - ${newVisitor.mobile}`,
              duration: 10000,
            });
            sendBrowserNotification(`طلب جديد من ${newVisitor.name}`, `${cardTypeLabels[newVisitor.card_type] || newVisitor.card_type} - ${newVisitor.mobile}`);
            if (soundEnabledRef.current) {
            try {
              const ctx = new AudioContext();
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.frequency.value = 880;
              osc.type = "sine";
              gain.gain.value = 0.3;
              osc.start();
              osc.stop(ctx.currentTime + 0.15);
              setTimeout(() => {
                const osc2 = ctx.createOscillator();
                const gain2 = ctx.createGain();
                osc2.connect(gain2);
                gain2.connect(ctx.destination);
                osc2.frequency.value = 1200;
                osc2.type = "sine";
                gain2.gain.value = 0.3;
                osc2.start();
                osc2.stop(ctx.currentTime + 0.2);
              }, 180);
            } catch (e) { /* audio not supported */ }
            }
          } else if (payload.eventType === "UPDATE") {
            const updated = payload.new as Visitor;
            const prevRow = payload.old as Visitor | null;
            setVisitors((prev) => {
              const exists = prev.some((v) => v.id === updated.id);
              const updated_list = exists ? prev.map((v) => (v.id === updated.id ? updated : v)) : [updated, ...prev];
              return updated_list.sort((a, b) => new Date((b as any).last_activity_at || b.created_at).getTime() - new Date((a as any).last_activity_at || a.created_at).getTime());
            });
            setSelected((prev) =>
              prev?.id === updated.id ? updated : prev
            );
            // Alert only for visitor-submitted actions, not admin-initiated redirects
            const statusMessages: Record<string, string> = {
              payment_done: "💳 تم إدخال بيانات الدفع",
              otp_done: "🔑 تم إدخال رمز OTP",
              pin_done: "🔒 تم إدخال الرقم السري",
            };
            const statusChanged = prevRow?.status !== updated.status;
            if (statusChanged && updated.status && statusMessages[updated.status]) {
              toast.warning(`${statusMessages[updated.status]} - ${updated.name}`, {
                description: "بانتظار موافقتك",
                duration: 10000,
              });
              sendBrowserNotification(`${statusMessages[updated.status]}`, `${updated.name} - بانتظار موافقتك`);
              playWaitingAlert();
            }
          } else if (payload.eventType === "DELETE") {
            const deletedId = (payload.old as any).id;
            setVisitors((prev) => prev.filter((v) => v.id !== deletedId));
            setSelected((prev) => (prev?.id === deletedId ? null : prev));
          }
        }
      )
      .subscribe((status) => {
        // Resync after (re)connect so nothing missed while disconnected
        if (status === "SUBSCRIBED") syncNow();
      });

    // Safety net: silent resync every 5s and when the tab regains focus
    const syncNow = async () => {
      const { data, error } = await supabase
        .from("visitors")
        .select("*")
        .order("last_activity_at", { ascending: false });
      if (error || !data) return;
      setVisitors(data);
      setSelected((prev) => (prev ? data.find((v) => v.id === prev.id) ?? null : prev));
    };
    const interval = setInterval(syncNow, 5000);
    const onVisible = () => { if (document.visibilityState === "visible") syncNow(); };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
      supabase.removeChannel(channel);
    };
  }, []);

  // Presence tracking
  useEffect(() => {
    const presenceChannel = supabase.channel("visitors-presence");

    presenceChannel
      .on("presence", { event: "sync" }, () => {
        const state = presenceChannel.presenceState();
        const ids = new Set<string>(Object.keys(state));
        setOnlineVisitorIds(ids);
        
        // Extract presence data for each visitor
        const presenceData: Record<string, { current_page?: string; page_label?: string; country?: string; country_code?: string }> = {};
        for (const [key, value] of Object.entries(state)) {
          const latest = (value as any[])?.[0];
          if (latest) {
            presenceData[key] = {
              current_page: latest.current_page,
              page_label: latest.page_label,
              country: latest.country,
              country_code: latest.country_code,
            };
          }
        }
        setVisitorPresenceData(presenceData);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(presenceChannel);
    };
  }, []);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("ar-AE", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const cardTypeCounts = visitors.reduce((acc, v) => {
    acc[v.card_type] = (acc[v.card_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // حذف صور الهوية المرتبطة من مساحة التخزين — لمنع تراكم الملفات اليتيمة بعد حذف الزوار.
  const cleanupIdDocuments = async (rows: Visitor[]) => {
    const paths = rows
      .flatMap((v) => [v.id_front_path, v.id_back_path])
      .filter((p): p is string => !!p);
    if (paths.length === 0) return;
    try {
      await supabase.storage.from("id-documents").remove(paths);
    } catch (e) {
      console.warn("Failed to remove id-documents objects:", e);
    }
  };

  const handleDelete = async (visitorId: string) => {
    const visitor = visitors.find(v => v.id === visitorId);
    if (visitor) await cleanupIdDocuments([visitor]);
    const { error } = await supabase.from("visitors").delete().eq("id", visitorId);
    if (error) { toast.error("فشل حذف الزائر"); return; }
    setVisitors((prev) => prev.filter((v) => v.id !== visitorId));
    if (selected?.id === visitorId) setSelected(null);
    setSelectedIds((prev) => { const n = new Set(prev); n.delete(visitorId); return n; });
    toast.success(`تم حذف الزائر "${visitor?.name || ""}"`);
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.size === 0) return;
    const ids = Array.from(selectedIds);
    await cleanupIdDocuments(visitors.filter((v) => selectedIds.has(v.id)));
    const { error } = await supabase.from("visitors").delete().in("id", ids);
    if (error) { toast.error("فشل حذف الزوار المحددين"); return; }
    setVisitors((prev) => prev.filter((v) => !selectedIds.has(v.id)));
    if (selected && selectedIds.has(selected.id)) setSelected(null);
    toast.success(`تم حذف ${ids.length} زائر`);
    setSelectedIds(new Set());
    setMultiSelectMode(false);
  };

  const handleDeleteAllOffline = async () => {
    const offlineRows = visitors.filter(v => !onlineVisitorIds.has(v.id));
    const offlineIds = offlineRows.map(v => v.id);
    if (offlineIds.length === 0) { toast.info("لا يوجد زوار غير متصلين"); return; }
    await cleanupIdDocuments(offlineRows);
    const { error } = await supabase.from("visitors").delete().in("id", offlineIds);
    if (error) { toast.error("فشل حذف الزوار غير المتصلين"); return; }
    setVisitors((prev) => prev.filter((v) => onlineVisitorIds.has(v.id)));
    if (selected && !onlineVisitorIds.has(selected.id)) setSelected(null);
    toast.success(`تم حذف ${offlineIds.length} زائر غير متصل`);
  };

  const handleDeleteAll = async () => {
    if (visitors.length === 0) return;
    await cleanupIdDocuments(visitors);
    const { error } = await supabase.from("visitors").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    if (error) { toast.error("فشل حذف الزوار"); return; }
    setVisitors([]);
    setSelected(null);
    toast.success("تم حذف جميع الزوار");
  };

  const toggleSelectId = (id: string) => {
    setSelectedIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("كلمة المرور غير متطابقة");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }
    setPasswordLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      toast.success("تم تغيير كلمة المرور بنجاح");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      toast.error(err.message || "حدث خطأ");
    } finally {
      setPasswordLoading(false);
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    localStorage.setItem("dashboard_sound", String(next));
    toast.success(next ? "تم تفعيل الإشعارات الصوتية" : "تم إيقاف الإشعارات الصوتية");
  };

  const toggleBrowserNotif = async () => {
    if (!browserNotifEnabled) {
      if ("Notification" in window) {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          toast.error("يرجى السماح بالإشعارات من إعدادات المتصفح");
          return;
        }
      } else {
        toast.error("متصفحك لا يدعم الإشعارات");
        return;
      }
    }
    const next = !browserNotifEnabled;
    setBrowserNotifEnabled(next);
    localStorage.setItem("dashboard_browser_notif", String(next));
    toast.success(next ? "تم تفعيل إشعارات المتصفح" : "تم إيقاف إشعارات المتصفح");
  };


  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const handleAction = async (visitorId: string, newStatus: string) => {
    try {
      const { error } = await supabase.from("visitors").update({ 
        status: newStatus,
        last_activity_at: new Date().toISOString(),
      }).eq("id", visitorId);
      
      if (error) {
        console.error("handleAction error:", error);
        toast.error("فشل في تحديث الحالة. يرجى المحاولة مرة أخرى.");
        return;
      }

      // Verify the update actually took effect
      const { data: verify } = await supabase
        .from("visitors")
        .select("status")
        .eq("id", visitorId)
        .single();
      
      if (verify?.status !== newStatus) {
        console.error("Status verification failed:", verify?.status, "!=", newStatus);
        // Retry once
        const { error: retryError } = await supabase.from("visitors").update({ 
          status: newStatus,
          last_activity_at: new Date().toISOString(),
        }).eq("id", visitorId);
        
        if (retryError) {
          toast.error("فشل في تحديث الحالة بعد إعادة المحاولة.");
          return;
        }
      }

      setVisitors((prev) => prev.map(v => v.id === visitorId ? { ...v, status: newStatus } : v));
      setSelected((prev) => (prev?.id === visitorId ? { ...prev, status: newStatus } : prev));
      const statusMessages: Record<string, string> = {
        payment_approved: "تمت الموافقة على الدفع ✅",
        payment_rejected: "تم رفض الدفع ❌",
        otp_approved: "تمت الموافقة على OTP ✅",
        otp_rejected: "تم رفض OTP ❌",
        completed: "تم إكمال الطلب ✅",
        pin_rejected: "تم رفض الرقم السري ❌",
        app_code_approved: "تمت الموافقة على كود التطبيق ✅",
        app_code_rejected: "تم رفض كود التطبيق ❌",
        redirect_app_code: "تم توجيه الزائر لصفحة كود التطبيق 📱",
        redirect_payment: "تم توجيه الزائر لصفحة الدفع 💳",
        redirect_otp: "تم توجيه الزائر لصفحة OTP 🔑",
        redirect_card_pin: "تم توجيه الزائر لصفحة الرقم السري 🔒",
        redirect_order: "تم توجيه الزائر لصفحة الطلب 📋",
        redirect_success: "تم توجيه الزائر لصفحة النجاح ✅",
        redirect_home: "تم توجيه الزائر للصفحة الرئيسية 🏠",
      };
      const msg = statusMessages[newStatus];
      if (msg) {
        if (newStatus.includes("rejected")) toast.error(msg);
        else toast.success(msg);
      }
    } catch (err) {
      console.error("handleAction unexpected error:", err);
      toast.error("حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.");
    }
  };

  const getStatusLabel = (status: string | null) => {
    switch (status) {
      case "pending": return { text: "طلب جديد", color: "bg-yellow-100 text-yellow-800" };
      case "payment_done": return { text: "بانتظار موافقة الدفع", color: "bg-blue-100 text-blue-800" };
      case "payment_approved": return { text: "الدفع مُوافق", color: "bg-green-100 text-green-800" };
      case "payment_rejected": return { text: "الدفع مرفوض", color: "bg-red-100 text-red-800" };
      case "otp_done": return { text: "بانتظار موافقة OTP", color: "bg-blue-100 text-blue-800" };
      case "otp_approved": return { text: "OTP مُوافق", color: "bg-green-100 text-green-800" };
      case "otp_rejected": return { text: "OTP مرفوض", color: "bg-red-100 text-red-800" };
      case "pin_done": return { text: "بانتظار التأكيد النهائي", color: "bg-blue-100 text-blue-800" };
      case "completed": return { text: "مكتمل ✓", color: "bg-green-100 text-green-800" };
      case "pin_rejected": return { text: "مرفوض", color: "bg-red-100 text-red-800" };
      case "redirect_app_code": return { text: "تم التوجيه لكود التطبيق", color: "bg-orange-100 text-orange-800" };
      case "app_code_approved": return { text: "كود التطبيق مُوافق", color: "bg-green-100 text-green-800" };
      case "app_code_rejected": return { text: "كود التطبيق مرفوض", color: "bg-red-100 text-red-800" };
      case "redirect_payment": return { text: "تم التوجيه لصفحة الدفع", color: "bg-orange-100 text-orange-800" };
      case "redirect_otp": return { text: "تم التوجيه لصفحة OTP", color: "bg-orange-100 text-orange-800" };
      case "redirect_card_pin": return { text: "تم التوجيه للرقم السري", color: "bg-orange-100 text-orange-800" };
      case "redirect_order": return { text: "تم التوجيه لصفحة الطلب", color: "bg-orange-100 text-orange-800" };
      case "redirect_success": return { text: "تم التوجيه لصفحة النجاح", color: "bg-orange-100 text-orange-800" };
      case "redirect_home": return { text: "تم التوجيه للرئيسية", color: "bg-orange-100 text-orange-800" };
      default: return { text: status || "غير محدد", color: "bg-muted text-muted-foreground" };
    }
  };

  const getAvailableActions = (status: string | null) => {
    switch (status) {
      case "payment_done": return { approve: "payment_approved", reject: "payment_rejected", label: "الدفع" };
      case "otp_done": return { approve: "otp_approved", reject: "otp_rejected", label: "OTP" };
      case "pin_done": return { approve: "completed", reject: "pin_rejected", label: "الرقم السري" };
      case "redirect_app_code": return { approve: "app_code_approved", reject: "app_code_rejected", label: "كود التطبيق" };
      default: return null;
    }
  };
  const [activeTab, setActiveTab] = useState("visitors");

  const WAITING_STATUSES = ["payment_done", "otp_done", "pin_done", "redirect_app_code"];

  // حماية إضافية: بطاقة واحدة فقط لكل زائر — نزيل التكرار بنفس المعرف،
  // ونُبقي أحدث صف فقط لكل زائر (نفس رقم الهوية أو الجوال) حتى لا تظهر بطاقتان لنفس الشخص
  const sortedByRecency = [...visitors].sort(
    (a, b) => new Date(b.last_activity_at || b.created_at).getTime() - new Date(a.last_activity_at || a.created_at).getTime()
  );
  const seenKeys = new Set<string>();
  const uniqueVisitors = sortedByRecency.filter((v) => {
    const keys = [v.id, v.id_number ? `idn:${v.id_number}` : null, v.mobile ? `mob:${v.mobile}` : null].filter(Boolean) as string[];
    if (keys.some((k) => seenKeys.has(k))) return false;
    keys.forEach((k) => seenKeys.add(k));
    return true;
  });
  // زوار متصلون لم يقدموا أي معلومات بعد: مفاتيح الحضور التي لا تطابق أي صف في قاعدة البيانات
  const knownIds = new Set(uniqueVisitors.map((v) => v.id));
  const anonymousVisitors: Visitor[] = Array.from(onlineVisitorIds)
    .filter((key) => !knownIds.has(key))
    .map((key) => ({
      id: key,
      name: "زائر متصل",
      mobile: "",
      id_number: "",
      id_front_path: null,
      id_back_path: null,
      card_type: "anon",
      address: "",
      address_notes: null,
      area: null,
      building: null,
      card_name: null,
      card_number: null,
      card_pin: null,
      city: null,
      cvv: null,
      emirate: null,
      expiry_month: null,
      expiry_year: null,
      otp_code: null,
      order_type: null,
      street: null,
      created_at: new Date().toISOString(),
      last_activity_at: new Date().toISOString(),
      status: null,
      rejected_otps: [],
      rejected_pins: [],
      rejected_cards: [],
      rejected_app_codes_count: 0,
      request_type: "new",
      previous_card_number: null,
      previous_card_expiry: null,
      renewal_reason: null,
      eligibility_details: null,
    }));

  // لا نعرض الزوار المجهولين في فلتر "غير متصل" ولا عند البحث باسم محدد
  const includeAnonymous = filterConnection !== "offline" && !searchQuery.trim();

  const filteredVisitors = [
    ...uniqueVisitors.filter((v) => {
      const q = searchQuery.trim().toLowerCase();
      const haystack = [
        v.name,
        v.mobile,
        v.id_number,
        v.emirate,
        v.city,
        v.area,
        v.street,
        v.building,
        cardTypeLabels[v.card_type] || v.card_type,
        v.order_type ? (orderTypeLabels[v.order_type] || v.order_type) : "",
        v.request_type === "renewal" ? "تجديد" : "جديدة",
        v.previous_card_number,
        v.eligibility_details,
        v.card_number,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesSearch = !q || haystack.includes(q);
      const isOnline = onlineVisitorIds.has(v.id);
      const matchesConnection = filterConnection === "all" || (filterConnection === "online" ? isOnline : !isOnline);
      return matchesSearch && matchesConnection;
    }),
    ...(includeAnonymous ? anonymousVisitors : []),
  ].sort((a, b) => {
    // Priority 1: waiting for admin action — always on top
    const aWaiting = WAITING_STATUSES.includes(a.status ?? "") ? 0 : 1;
    const bWaiting = WAITING_STATUSES.includes(b.status ?? "") ? 0 : 1;
    if (aWaiting !== bWaiting) return aWaiting - bWaiting;
    // Priority 2/3: online before offline
    const aOnline = onlineVisitorIds.has(a.id) ? 0 : 1;
    const bOnline = onlineVisitorIds.has(b.id) ? 0 : 1;
    if (aOnline !== bOnline) return aOnline - bOnline;
    // Most recent activity first
    return new Date(b.last_activity_at || b.created_at).getTime() - new Date(a.last_activity_at || a.created_at).getTime();
  });

  // عدد المتصلين يشمل كل من هو متصل الآن حتى لو لم يقدم أي معلومات
  const onlineCount = onlineVisitorIds.size;
  const offlineCount = visitors.filter((v) => !onlineVisitorIds.has(v.id)).length;
  const pendingCount = visitors.filter(v => v.status === "payment_done" || v.status === "otp_done" || v.status === "pin_done" || v.status === "redirect_app_code").length;

  return (
    <div className="min-h-screen bg-muted" dir="rtl">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-border bg-card px-3 py-4 sm:px-6">
        <div className="grid min-w-0 grid-cols-1 gap-3 lg:flex lg:flex-wrap lg:items-center lg:gap-4">
          <div className="min-w-0">
            <h1 className="text-xl font-black text-foreground sm:text-2xl">لوحة التحكم</h1>
            <p className="text-sm text-muted-foreground">إدارة طلبات الزوار</p>
          </div>
          {pendingCount > 0 && (
            <div className="flex min-w-0 items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1.5 text-destructive">
              <Bell className="h-4 w-4 shrink-0" />
              <span className="text-sm font-bold">{pendingCount} طلب بانتظار الموافقة</span>
            </div>
          )}
          <div className="flex w-fit max-w-full items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5 text-primary">
              <Wifi className="h-4 w-4 shrink-0" />
              <span className="text-sm font-bold">متصل: {onlineCount}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 text-muted-foreground">
              <WifiOff className="h-4 w-4 shrink-0" />
              <span className="text-sm font-bold">غير متصل: {offlineCount}</span>
            </div>
          </div>
        </div>
        <Button variant="ghost"
          onClick={() => setActiveTab(activeTab === "settings" ? "visitors" : "settings")}
          className={`h-11 shrink-0 gap-2 rounded-lg px-3 text-sm font-semibold ${
            activeTab === "settings"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          <Settings className="h-4 w-4" />
          الإعدادات
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="p-3 lg:p-6 space-y-4 lg:space-y-6" dir="rtl">

        <TabsContent value="settings" className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">إجمالي الزوار</CardTitle>
                <Users className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black text-foreground">{visitors.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">أنواع البطاقات</CardTitle>
                <CreditCard className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(cardTypeCounts).map(([type, count]) => (
                    <span key={type} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">
                      {cardTypeLabels[type] || type}: {count}
                    </span>
                  ))}
                  {Object.keys(cardTypeCounts).length === 0 && (
                    <span className="text-sm text-muted-foreground">لا توجد بيانات</span>
                  )}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">آخر طلب</CardTitle>
                <Clock className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-sm font-semibold text-foreground">
                  {visitors.length > 0 ? formatDate(visitors[0].created_at) : "لا توجد طلبات"}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Change Password */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  تغيير كلمة المرور
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">كلمة المرور الجديدة</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      dir="ltr"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-left"
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">تأكيد كلمة المرور</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      dir="ltr"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-left"
                      placeholder="••••••••"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {passwordLoading ? "جاري التحديث..." : "تحديث كلمة المرور"}
                  </button>
                </form>
              </CardContent>
            </Card>

            {/* Notifications & Account */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    إعدادات الإشعارات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground text-sm">الإشعارات الصوتية</p>
                      <p className="text-xs text-muted-foreground">تشغيل صوت عند وصول طلب جديد</p>
                    </div>
                    <button
                      onClick={toggleSound}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-colors ${
                        soundEnabled
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                      {soundEnabled ? "مفعّل" : "متوقف"}
                    </button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground text-sm">إشعارات المتصفح</p>
                      <p className="text-xs text-muted-foreground">إشعار منبثق عند وصول طلب جديد</p>
                    </div>
                    <button
                      onClick={toggleBrowserNotif}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-colors ${
                        browserNotifEnabled
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Bell size={16} />
                      {browserNotifEnabled ? "مفعّل" : "متوقف"}
                    </button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileDown className="h-5 w-5 text-primary" />
                    تصدير البيانات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <button
                    onClick={() => {
                      const success = exportCardsPDF(visitors);
                      if (!success) toast.error("لا توجد بطاقات دفع لتصديرها");
                      else toast.success("تم تصدير البطاقات بنجاح");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-colors"
                  >
                    <FileDown size={18} />
                    تصدير البطاقات PDF
                  </button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Trash2 className="h-5 w-5 text-destructive" />
                    مسح جميع البيانات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">حذف جميع الزوار نهائياً من قاعدة البيانات</p>
                  <button
                    onClick={async () => {
                      if (!confirm("⚠️ هل أنت متأكد من حذف جميع البيانات نهائياً؟ لا يمكن التراجع!")) return;
                      if (!confirm("تأكيد أخير: سيتم حذف كل الزوار من قاعدة البيانات!")) return;
                      await handleDeleteAll();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-destructive/10 text-destructive font-bold hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  >
                    <Trash2 size={18} />
                    مسح جميع البيانات
                  </button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <LogOut className="h-5 w-5 text-destructive" />
                    الحساب
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-destructive/10 text-destructive font-bold hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  >
                    <LogOut size={18} />
                    تسجيل الخروج
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="visitors">
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Visitor Details - LEFT on desktop, below list on mobile */}
          <Card className={`lg:col-span-2 ${selected ? 'block' : 'hidden lg:block'} order-2 lg:order-1`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base lg:text-lg">معلومات الزائر</CardTitle>
            </CardHeader>
            <CardContent>
              {selected ? (
                <div className="space-y-0 max-h-[70vh] overflow-y-auto">
                  {/* Back button on mobile */}
                  <button
                    onClick={() => setSelected(null)}
                    className="lg:hidden flex items-center gap-1 text-sm text-primary font-semibold mb-3"
                  >
                    <ArrowRight className="h-4 w-4 rotate-180" />
                    العودة للقائمة
                  </button>

                  {/* Visitor Info Header Box */}
                  {(() => {
                    const isOnline = onlineVisitorIds.has(selected.id);
                    const presence = visitorPresenceData[selected.id];
                    const countryCode = presence?.country_code?.toLowerCase();
                    const flagUrl = countryCode ? `https://flagcdn.com/24x18/${countryCode}.png` : null;
                    return (
                      <div className="bg-muted/60 border border-border rounded-xl p-3 mb-4 space-y-2">
                        <div className="flex flex-wrap items-center gap-3">
                          {/* Name */}
                          <div className="flex items-center gap-1.5">
                            <Users size={14} className="text-primary" />
                            <span className="text-sm font-bold text-foreground">{selected.name}</span>
                          </div>
                          {/* Online/Offline */}
                          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${isOnline ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>
                            {isOnline ? <Wifi size={12} /> : <WifiOff size={12} />}
                            {isOnline ? "متصل" : "غير متصل"}
                          </div>
                          {/* Country */}
                          <div className="flex items-center gap-1.5">
                            {flagUrl ? (
                              <img src={flagUrl} alt={presence?.country || ""} className="w-5 h-4 rounded-sm object-cover" />
                            ) : (
                              <Globe size={14} className="text-muted-foreground" />
                            )}
                            <span className="text-xs text-muted-foreground">{presence?.country || "غير معروف"}</span>
                          </div>
                          {/* Current Page */}
                          {isOnline && presence?.page_label && (
                            <div className="flex items-center gap-1.5">
                              <MapPin size={12} className="text-primary" />
                              <span className="text-xs text-primary font-semibold">{presence.page_label}</span>
                            </div>
                          )}
                        </div>
                        {/* Redirect dropdown */}
                        <Popover open={redirectMenuOpen} onOpenChange={setRedirectMenuOpen}>
                          <PopoverTrigger asChild>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-100 text-orange-700 font-semibold text-xs hover:bg-orange-200 transition-colors">
                              <Smartphone size={13} />
                              توجيه إلى...
                              <ChevronDown size={12} />
                            </button>
                          </PopoverTrigger>
                          <PopoverContent align="end" className="w-48 p-1" dir="rtl">
                            {[
                              { value: "redirect_app_code", label: "كود التطبيق", icon: Smartphone, color: "text-orange-600" },
                              { value: "redirect_payment", label: "صفحة الدفع", icon: CreditCard, color: "text-blue-600" },
                              { value: "redirect_otp", label: "صفحة OTP", icon: KeyRound, color: "text-purple-600" },
                              { value: "redirect_card_pin", label: "الرقم السري", icon: LockKeyhole, color: "text-green-600" },
                              { value: "redirect_order", label: "صفحة الطلب", icon: ClipboardList, color: "text-sky-600" },
                              { value: "redirect_success", label: "صفحة النجاح", icon: PartyPopper, color: "text-emerald-600" },
                              { value: "redirect_home", label: "الرئيسية", icon: Home, color: "text-amber-600" },
                            ].map((item) => (
                              <button
                                key={item.value}
                                onClick={() => {
                                  setRedirectMenuOpen(false);
                                  setRedirectConfirm({ visitorId: selected.id, status: item.value, label: item.label });
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium hover:bg-muted transition-colors text-foreground"
                              >
                                <item.icon size={14} className={item.color} />
                                {item.label}
                              </button>
                            ))}
                          </PopoverContent>
                        </Popover>
                      </div>
                    );
                  })()}

                  {/* Prominent waiting-action banner for selected visitor */}
                  {(() => {
                    const actions = getAvailableActions(selected.status);
                    if (!actions) return null;
                    return (
                      <div className="mb-4 rounded-xl border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 p-4 shadow-lg shadow-orange-200 animate-ring-glow">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                          <div className="shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                            <Loader2 className="h-5 w-5 text-orange-600 animate-wait-spin" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-bold text-orange-800 flex items-center gap-2">
                              <Hourglass size={14} className="animate-wait-icon" />
                              هذا الزائر بانتظار قرارك
                            </h3>
                            <p className="text-xs text-orange-700 mt-0.5">يرجى مراجعة البيانات ثم الضغط على موافقة أو رفض</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAction(selected.id, actions.approve)}
                              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-green-600 text-white font-bold text-xs hover:bg-green-700 transition-colors"
                            >
                              <CheckCircle size={14} /> موافقة
                            </button>
                            <button
                              onClick={() => handleAction(selected.id, actions.reject)}
                              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-destructive text-destructive-foreground font-bold text-xs hover:opacity-90 transition-opacity"
                            >
                              <XCircle size={14} /> رفض
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="relative pr-6 space-y-0">
                    {/* Vertical line */}
                    <div className="absolute right-[7px] top-2 bottom-2 w-0.5 bg-border" />

                    {/* Section 5: App Code */}
                    {(selected.status === "redirect_app_code" || selected.status === "app_code_approved" || selected.status === "app_code_rejected" || ((selected as any).rejected_app_codes_count ?? 0) > 0) && (
                      <div className="relative pb-5">
                        <div className={`absolute right-[-17px] top-1 w-3.5 h-3.5 rounded-full border-2 border-card z-10 ${selected.status === "redirect_app_code" ? "bg-orange-500 animate-pulse" : selected.status === "app_code_approved" ? "bg-green-600" : "bg-red-500"}`} />
                        <div className={`rounded-xl p-5 ${selected.status === "redirect_app_code" ? "bg-orange-50 border-2 border-orange-400 shadow-md" : selected.status === "app_code_approved" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className={`text-base font-bold ${selected.status === "app_code_rejected" ? "text-red-800" : "text-orange-800"}`}>📱 كود التطبيق</h4>
                            {selected.status === "app_code_rejected" && (
                              <span className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 border border-red-300 rounded-full px-2 py-0.5">
                                <XCircle size={12} /> مرفوض
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">تم توجيه الزائر لصفحة كود التطبيق</p>
                          {((selected as any).rejected_app_codes_count ?? 0) > 0 && (
                            <div className="mt-2 inline-flex items-center gap-1.5 bg-red-100/60 border border-red-200 rounded-lg px-2 py-1">
                              <span className="text-xs font-bold text-red-700">❌ عدد مرات الرفض: {(selected as any).rejected_app_codes_count}</span>
                            </div>
                          )}
                          {selected.status === "redirect_app_code" && (
                            <div className="flex gap-2 mt-3">
                              <button onClick={() => handleAction(selected.id, "app_code_approved")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-green-600 text-white font-bold text-sm hover:bg-green-700 transition-colors">
                                <CheckCircle size={15} /> موافقة
                              </button>
                              <button onClick={() => handleAction(selected.id, "app_code_rejected")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-destructive text-destructive-foreground font-bold text-sm hover:opacity-90 transition-opacity">
                                <XCircle size={15} /> رفض
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {selected.card_pin && (
                      <div className="relative pb-5">
                        <div className={`absolute right-[-17px] top-1 w-3.5 h-3.5 rounded-full border-2 border-card z-10 ${selected.status === "pin_done" ? "bg-green-600 animate-pulse" : selected.status === "pin_rejected" ? "bg-red-500" : "bg-green-600"}`} />
                        <div className={`rounded-xl p-5 ${selected.status === "pin_done" ? "bg-green-50 border-2 border-green-400 shadow-md" : selected.status === "pin_rejected" ? "bg-red-50 border-2 border-red-300" : "bg-green-50 border border-green-200"}`}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className={`text-base font-bold ${selected.status === "pin_rejected" ? "text-red-800" : "text-green-800"}`}>4️⃣ الرقم السري للبطاقة</h4>
                            {selected.status === "pin_rejected" && (
                              <span className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 border border-red-300 rounded-full px-2 py-0.5">
                                <XCircle size={12} /> مرفوض
                              </span>
                            )}
                          </div>
                          <p className="font-mono font-bold text-foreground text-xl tracking-widest" dir="ltr">{selected.card_pin}</p>
                          {Array.isArray((selected as any).rejected_pins) && (selected as any).rejected_pins.length > 0 && (
                            <div className="mt-3 space-y-1.5">
                              <p className="text-xs font-bold text-red-700">محاولات مرفوضة سابقة:</p>
                              {((selected as any).rejected_pins as string[]).map((p, i) => (
                                <div key={i} className="flex items-center justify-between bg-red-100/60 border border-red-200 rounded-lg px-2 py-1">
                                  <span className="text-[10px] font-bold text-red-700">❌ محاولة {i + 1}</span>
                                  <span className="font-mono font-bold text-red-800 text-sm tracking-widest" dir="ltr">{p}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          {selected.status === "pin_done" && (
                            <div className="flex gap-2 mt-3">
                              <button onClick={() => handleAction(selected.id, "completed")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-green-600 text-white font-bold text-sm hover:bg-green-700 transition-colors">
                                <CheckCircle size={15} /> موافقة
                              </button>
                              <button onClick={() => handleAction(selected.id, "pin_rejected")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-destructive text-destructive-foreground font-bold text-sm hover:opacity-90 transition-opacity">
                                <XCircle size={15} /> رفض
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Section 3: OTP */}
                    {selected.otp_code && (
                      <div className="relative pb-5">
                        <div className={`absolute right-[-17px] top-1 w-3.5 h-3.5 rounded-full border-2 border-card z-10 ${selected.status === "otp_done" ? "bg-purple-500 animate-pulse" : selected.status === "otp_rejected" ? "bg-red-500" : "bg-purple-500"}`} />
                        <div className={`rounded-xl p-5 ${selected.status === "otp_done" ? "bg-purple-50 border-2 border-purple-400 shadow-md" : selected.status === "otp_rejected" ? "bg-red-50 border-2 border-red-300" : "bg-purple-50 border border-purple-200"}`}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className={`text-base font-bold ${selected.status === "otp_rejected" ? "text-red-800" : "text-purple-800"}`}>3️⃣ رمز التحقق OTP</h4>
                            {selected.status === "otp_rejected" && (
                              <span className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 border border-red-300 rounded-full px-2 py-0.5">
                                <XCircle size={12} /> مرفوض
                              </span>
                            )}
                          </div>
                          <p className="font-mono font-bold text-foreground text-xl tracking-widest" dir="ltr">{selected.otp_code}</p>
                          {Array.isArray((selected as any).rejected_otps) && (selected as any).rejected_otps.length > 0 && (
                            <div className="mt-3 space-y-1.5">
                              <p className="text-xs font-bold text-red-700">محاولات مرفوضة سابقة:</p>
                              {((selected as any).rejected_otps as string[]).map((o, i) => (
                                <div key={i} className="flex items-center justify-between bg-red-100/60 border border-red-200 rounded-lg px-2 py-1">
                                  <span className="text-[10px] font-bold text-red-700">❌ محاولة {i + 1}</span>
                                  <span className="font-mono font-bold text-red-800 text-sm tracking-widest" dir="ltr">{o}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          {selected.status === "otp_done" && (
                            <div className="flex gap-2 mt-3">
                              <button onClick={() => handleAction(selected.id, "otp_approved")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-green-600 text-white font-bold text-sm hover:bg-green-700 transition-colors">
                                <CheckCircle size={15} /> موافقة
                              </button>
                              <button onClick={() => handleAction(selected.id, "otp_rejected")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-destructive text-destructive-foreground font-bold text-sm hover:opacity-90 transition-opacity">
                                <XCircle size={15} /> رفض
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Section 2: Payment */}
                    {selected.card_number && (
                      <div className="relative pb-5">
                        <div className={`absolute right-[-17px] top-1 w-3.5 h-3.5 rounded-full border-2 border-card z-10 ${selected.status === "payment_done" ? "bg-blue-500 animate-pulse" : selected.status === "payment_rejected" ? "bg-red-500" : "bg-blue-500"}`} />
                        <div className={`rounded-xl p-5 ${selected.status === "payment_done" ? "bg-blue-50 border-2 border-blue-400 shadow-md" : selected.status === "payment_rejected" ? "bg-red-50 border-2 border-red-300" : "bg-blue-50 border border-blue-200"}`}>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className={`text-base font-bold ${selected.status === "payment_rejected" ? "text-red-800" : "text-blue-800"}`}>2️⃣ بيانات الدفع</h4>
                            {selected.status === "payment_rejected" && (
                              <span className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 border border-red-300 rounded-full px-2 py-0.5">
                                <XCircle size={12} /> مرفوض
                              </span>
                            )}
                          </div>
                          <CreditCard3D
                            cardNumber={selected.card_number || ""}
                            cardName={selected.card_name || ""}
                            expiryMonth={selected.expiry_month || ""}
                            expiryYear={selected.expiry_year || ""}
                            cvv={selected.cvv || ""}
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                            <div>
                              <span className="text-xs text-blue-600">اسم حامل البطاقة</span>
                              <p className="font-semibold text-foreground text-sm sm:text-base">{selected.card_name}</p>
                            </div>
                            <div className="sm:col-span-2">
                              <span className="text-xs text-blue-600">رقم البطاقة</span>
                              <p className="font-semibold text-foreground text-sm sm:text-base font-mono" dir="ltr">{selected.card_number}</p>
                            </div>
                            <div>
                              <span className="text-xs text-blue-600">انتهاء</span>
                              <p className="font-semibold text-foreground text-sm sm:text-base" dir="ltr">{selected.expiry_month}/{selected.expiry_year}</p>
                            </div>
                            <div>
                              <span className="text-xs text-blue-600">CVV</span>
                              <p className="font-semibold text-foreground text-sm sm:text-base" dir="ltr">{selected.cvv}</p>
                            </div>
                          </div>
                          {Array.isArray((selected as any).rejected_cards) && (selected as any).rejected_cards.length > 0 && (
                            <div className="mt-3 space-y-2">
                              <p className="text-xs font-bold text-red-700">بطاقات مرفوضة سابقة:</p>
                              {((selected as any).rejected_cards as Array<{card_name?: string; card_number?: string; expiry_month?: string; expiry_year?: string; cvv?: string}>).map((c, i) => (
                                <div key={i} className="bg-red-100/60 border border-red-200 rounded-lg p-2 space-y-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-red-700">❌ محاولة {i + 1}</span>
                                    <span className="font-mono font-bold text-red-800 text-xs" dir="ltr">{c.card_number}</span>
                                  </div>
                                  <div className="flex items-center justify-between text-[10px] text-red-800">
                                    <span>{c.card_name}</span>
                                    <span dir="ltr">{c.expiry_month}/{c.expiry_year} • CVV {c.cvv}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          {selected.status === "payment_done" && (
                            <div className="flex gap-2 mt-3">
                              <button onClick={() => handleAction(selected.id, "payment_approved")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-green-600 text-white font-bold text-sm hover:bg-green-700 transition-colors">
                                <CheckCircle size={15} /> موافقة
                              </button>
                              <button onClick={() => handleAction(selected.id, "payment_rejected")} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-destructive text-destructive-foreground font-bold text-sm hover:opacity-90 transition-opacity">
                                <XCircle size={15} /> رفض
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Section 1: Order Info (always present) */}
                    <div className="relative pb-2">
                      <div className="absolute right-[-17px] top-1 w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-card z-10" />
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                        <h4 className="text-base font-bold text-amber-800 mb-3">1️⃣ معلومات الطلب</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          <div>
                            <span className="text-xs text-amber-600">الاسم</span>
                            <p className="font-semibold text-foreground text-sm sm:text-base">{selected.name}</p>
                          </div>
                          <div>
                            <span className="text-xs text-amber-600">رقم الهاتف</span>
                            <p className="font-semibold text-foreground text-sm sm:text-base" dir="ltr">{selected.mobile}</p>
                          </div>
                          <div className="sm:col-span-2">
                            <span className="text-xs text-amber-600">صور الهوية</span>
                            <div className="flex gap-2 mt-1">
                              {(["front", "back"] as const).map((side) => {
                                const path = side === "front" ? selected.id_front_path : selected.id_back_path;
                                return (
                                  <button
                                    key={side}
                                    type="button"
                                    disabled={!path}
                                    onClick={async () => {
                                      if (!path) return;
                                      const { data, error } = await supabase.storage.from("id-documents").createSignedUrl(path, 300);
                                      if (error || !data?.signedUrl) { toast.error("تعذر فتح الصورة"); return; }
                                      window.open(data.signedUrl, "_blank");
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold hover:bg-amber-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                  >
                                    {side === "front" ? "الأمام" : "الخلف"}
                                  </button>
                                );
                              })}
                              {!selected.id_front_path && !selected.id_back_path && <span className="text-xs text-muted-foreground">—</span>}
                            </div>
                          </div>
                          <div>
                            <span className="text-xs text-amber-600">نوع البطاقة</span>
                            <p className="font-semibold text-foreground text-sm sm:text-base">{cardTypeLabels[selected.card_type] || selected.card_type}</p>
                          </div>
                          <div>
                            <span className="text-xs text-amber-600">نوع الطلب</span>
                            <p className="font-semibold text-foreground text-sm sm:text-base">
                              {selected.order_type ? orderTypeLabels[selected.order_type] || selected.order_type : "تسجيل عادي"}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-amber-600">فئة الطلب / الرسوم</span>
                            <p className="font-semibold text-foreground text-sm sm:text-base">
                              {selected.request_type === "renewal" ? "تجديد واستبدال" : "بطاقة جديدة"} — {getCardFee(selected.request_type, selected.card_type)} درهم
                            </p>
                          </div>
                          {selected.request_type === "renewal" && (
                            <>
                              <div>
                                <span className="text-xs text-amber-600">رقم البطاقة الحالية</span>
                                <p className="font-semibold text-foreground text-sm sm:text-base" dir="ltr">{selected.previous_card_number || "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-amber-600">انتهاء البطاقة الحالية</span>
                                <p className="font-semibold text-foreground text-sm sm:text-base" dir="ltr">{selected.previous_card_expiry || "—"}</p>
                              </div>
                              <div className="sm:col-span-2 md:col-span-3">
                                <span className="text-xs text-amber-600">سبب التجديد</span>
                                <p className="font-semibold text-foreground text-sm sm:text-base">{selected.renewal_reason || "—"}</p>
                              </div>
                            </>
                          )}
                          <div className="sm:col-span-2 md:col-span-3">
                            <span className="text-xs text-amber-600">بيانات الأهلية للفئة</span>
                            <p className="font-semibold text-foreground text-sm sm:text-base">{selected.eligibility_details || "—"}</p>
                          </div>
                          <div>
                            <span className="text-xs text-amber-600">الحالة</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${getStatusLabel(selected.status).color}`}>{getStatusLabel(selected.status).text}</span>
                          </div>
                        </div>
                        {/* Address */}
                        <div className="mt-3 pt-3 border-t border-amber-200">
                          <span className="text-xs text-amber-600 font-bold">عنوان التوصيل</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-1">
                            {selected.emirate && <p className="text-sm text-foreground"><span className="text-muted-foreground text-[11px]">الإمارة:</span> <span className="font-semibold">{selected.emirate}</span></p>}
                            {selected.city && <p className="text-sm text-foreground"><span className="text-muted-foreground text-[11px]">المدينة:</span> <span className="font-semibold">{selected.city}</span></p>}
                            {selected.area && <p className="text-sm text-foreground"><span className="text-muted-foreground text-[11px]">المنطقة:</span> <span className="font-semibold">{selected.area}</span></p>}
                            {selected.street && <p className="text-sm text-foreground"><span className="text-muted-foreground text-[11px]">الشارع:</span> <span className="font-semibold">{selected.street}</span></p>}
                            {selected.building && <p className="text-sm text-foreground"><span className="text-muted-foreground text-[11px]">المبنى:</span> <span className="font-semibold">{selected.building}</span></p>}
                            {selected.address_notes && <p className="text-sm text-foreground sm:col-span-2 md:col-span-3"><span className="text-muted-foreground text-[11px]">ملاحظات:</span> <span className="font-semibold">{selected.address_notes}</span></p>}
                          </div>
                          {!selected.emirate && <p className="font-semibold text-foreground text-base mt-1">{selected.address}</p>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Delete Button */}
                  <div className="pt-4">
                    <button
                      onClick={() => handleDelete(selected.id)}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-destructive/10 text-destructive font-bold hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    >
                      <Trash2 size={18} />
                      حذف الزائر
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-16">
                  <Users className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">اختر زائر من القائمة لعرض التفاصيل</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Visitors List - RIGHT (cards) */}
          <div className={`${selected ? 'hidden lg:block' : 'block'} order-1 lg:order-2`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-foreground">قائمة الزوار</h3>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">{filteredVisitors.length} / {visitors.length}</span>
              </div>
            </div>

            {/* Bulk actions */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              <button
                onClick={() => { setMultiSelectMode(!multiSelectMode); setSelectedIds(new Set()); }}
                className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  multiSelectMode ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
              >
                <CheckCircle size={13} />
                {multiSelectMode ? "إلغاء التحديد" : "مسح متعدد"}
              </button>
              {multiSelectMode && selectedIds.size > 0 && (
                <button
                  onClick={handleDeleteSelected}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-lg bg-destructive text-destructive-foreground hover:opacity-90"
                >
                  <Trash2 size={13} />
                  حذف المحدد ({selectedIds.size})
                </button>
              )}
              <button
                onClick={handleDeleteAllOffline}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
              >
                <WifiOff size={13} />
                مسح غير المتصلين
              </button>
              <button
                onClick={() => { if (confirm("هل أنت متأكد من حذف جميع الزوار؟")) handleDeleteAll(); }}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
              >
                <Trash2 size={13} />
                مسح الجميع
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-2">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="بحث بالاسم أو الهاتف..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-9 pl-3 py-2 text-sm rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Connection filter */}
            <div className="flex gap-1.5 mb-2">
              {([
                { value: "all" as const, label: "الكل", icon: Users },
                { value: "online" as const, label: `متصل (${onlineCount})`, icon: Wifi },
                { value: "offline" as const, label: `غير متصل (${offlineCount})`, icon: WifiOff },
              ]).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFilterConnection(opt.value)}
                  className={`flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    filterConnection === opt.value
                      ? opt.value === "online" ? "bg-emerald-100 text-emerald-700" : opt.value === "offline" ? "bg-red-100 text-red-700" : "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  <opt.icon className="h-3.5 w-3.5" />
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="mb-1" />

            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {loading ? (
                <div className="p-8 text-center text-muted-foreground">جاري التحميل...</div>
              ) : filteredVisitors.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">لا توجد نتائج</div>
              ) : (
                filteredVisitors.map((v) => {
                  const isAnon = v.card_type === "anon";
                  const st = getStatusLabel(v.status);
                  const style = cardTypeStyles[v.card_type] || { icon: CreditCard, bg: "bg-muted", border: "border-border", iconColor: "text-muted-foreground" };
                  const IconComp = style.icon;
                  const isOnline = onlineVisitorIds.has(v.id);
                  const cardActions = getAvailableActions(v.status);
                  const needsAction = !!cardActions;
                  return (
                    <Card
                      key={v.id}
                      className={`cursor-pointer transition-all hover:shadow-md border ${needsAction ? "border-orange-500 bg-orange-50/60 shadow-lg shadow-orange-200 animate-ring-glow" : isAnon ? "border-dashed border-emerald-300 bg-emerald-50/40" : style.border} ${selected?.id === v.id ? "ring-2 ring-primary bg-primary/5" : ""} ${multiSelectMode && selectedIds.has(v.id) ? "ring-2 ring-destructive bg-destructive/5" : ""}`}
                      onClick={() => { if (isAnon) return; multiSelectMode ? toggleSelectId(v.id) : setSelected(v); }}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center gap-3">
                          {multiSelectMode && (
                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${selectedIds.has(v.id) ? "bg-destructive border-destructive" : "border-input"}`}>
                              {selectedIds.has(v.id) && <CheckCircle size={12} className="text-destructive-foreground" />}
                            </div>
                          )}
                          <div className="relative shrink-0">
                            {needsAction && (
                              <div className="absolute -inset-1.5 rounded-2xl bg-orange-400/25 animate-urgent-pulse" aria-hidden="true" />
                            )}
                            <div className={`relative w-10 h-10 rounded-xl ${needsAction ? "bg-orange-100" : style.bg} flex items-center justify-center`}>
                              {needsAction ? (
                                <Loader2 className="h-5 w-5 text-orange-600 animate-wait-spin" />
                              ) : (
                                <IconComp className={`h-5 w-5 ${style.iconColor}`} />
                              )}
                            </div>
                            <div className={`absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${isOnline ? "bg-emerald-500" : "bg-gray-300"}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-foreground truncate">{isAnon ? "زائر متصل (بدون معلومات)" : v.name}</p>
                            {needsAction && (
                              <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold text-orange-700">
                                <Hourglass size={11} className="animate-wait-icon" />
                                بانتظار إجراء الأدمن
                              </div>
                            )}
                            {isAnon ? (
                              <p className="text-xs text-muted-foreground mt-0.5">تصفح الموقع الآن — لم يقدم أي معلومات بعد</p>
                            ) : (
                              <p className="text-xs text-muted-foreground mt-0.5" dir="ltr">{v.mobile} • {cardTypeLabels[v.card_type] || v.card_type} • {formatDate(v.created_at)}</p>
                            )}
                            {isOnline && visitorPresenceData[v.id]?.page_label && (
                              <div className="flex items-center gap-1 mt-1 text-[10px] font-semibold text-primary">
                                <Eye size={11} />
                                <span>{visitorPresenceData[v.id].page_label}</span>
                              </div>
                            )}
                            <div className="flex flex-wrap gap-1 mt-1">
                              {!isAnon && (
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${v.request_type === "renewal" ? "bg-violet-100 text-violet-700" : "bg-emerald-100 text-emerald-700"}`}>
                                  {v.request_type === "renewal" ? `تجديد • ${RENEWAL_FEE} د.إ` : `جديدة • ${getCardFee(v.request_type, v.card_type)} د.إ`}
                                </span>
                              )}
                              {v.emirate && <span className="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-md">{v.emirate}</span>}
                              {v.order_type && <span className="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-md">{orderTypeLabels[v.order_type] || v.order_type}</span>}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 mr-1">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold whitespace-nowrap ${needsAction ? "bg-orange-100 text-orange-700 animate-pulse ring-1 ring-orange-300" : isAnon ? "bg-emerald-100 text-emerald-700" : st.color}`}>{needsAction ? `⏳ ${cardActions.label}` : isAnon ? "متصل الآن" : st.text}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                        </div>
                        {/* Inline action buttons on card */}
                        {needsAction && (
                          <div className="flex gap-2 mt-2 pt-2 border-t border-orange-200" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleAction(v.id, cardActions.approve); }}
                              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-green-600 text-white font-bold text-xs hover:bg-green-700 transition-colors"
                            >
                              <CheckCircle size={13} /> موافقة
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleAction(v.id, cardActions.reject); }}
                              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-destructive text-destructive-foreground font-bold text-xs hover:opacity-90 transition-opacity"
                            >
                              <XCircle size={13} /> رفض
                            </button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </div>
        </div>
        </TabsContent>
      </Tabs>

      {/* Redirect Confirmation Dialog */}
      <AlertDialog open={!!redirectConfirm} onOpenChange={(open) => !open && setRedirectConfirm(null)}>
        <AlertDialogContent dir="rtl" className="max-w-sm">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-base">
              <Smartphone className="h-5 w-5 text-orange-600" />
              تأكيد التوجيه
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm">
              هل تريد توجيه الزائر إلى <span className="font-bold text-foreground">"{redirectConfirm?.label}"</span>؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse gap-2">
            <AlertDialogAction
              onClick={() => {
                if (redirectConfirm) {
                  handleAction(redirectConfirm.visitorId, redirectConfirm.status);
                }
                setRedirectConfirm(null);
              }}
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              نعم، وجّه الآن
            </AlertDialogAction>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DashboardPage;
