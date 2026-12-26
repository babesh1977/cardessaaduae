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
  const [onlineVisitorIds, setOnlineVisitor
