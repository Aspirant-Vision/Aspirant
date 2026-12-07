"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { updateStudentProfileAction, logoutAction } from "@/lib/auth/actions";
import {
  getStudentDashboardDataAction,
  updateStudentAcademicsAction,
  updateStudentPreferencesAction,
  toggleCollegeShortlistAction,
  markStudentNotificationReadAction,
  markAllStudentNotificationsReadAction,
  StudentDashboardData,
} from "@/lib/student/actions";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Edit3,
  Check,
  LogOut,
  AlertCircle,
  Loader2,
  BookmarkCheck,
  MessageSquare,
  FileText,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Building2,
  Clock,
  ArrowUpRight,
  Headphones,
  Compass,
  RefreshCw,
  GraduationCap,
  SlidersHorizontal,
  Bell,
  Trash2,
  UserCheck,
  Radio,
} from "lucide-react";

interface StudentProfile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  city: string | null;
  state: string | null;
  avatar_url: string | null;
  role: string;
  account_status?: string;
  created_at?: string;
}

type DashboardTab = "overview" | "applications" | "shortlist" | "academics";

const LEAD_STATUS_META: Record<
  string,
  { label: string; badgeClass: string; step: number }
> = {
  new: {
    label: "Enquiry Received",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    step: 1,
  },
  contacted: {
    label: "Counsellor Contacted",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    step: 2,
  },
  interested: {
    label: "Shortlisted & Interested",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    step: 2,
  },
  counselling_scheduled: {
    label: "Counselling Scheduled",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    step: 3,
  },
  application_started: {
    label: "Application In Progress",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    step: 4,
  },
  application_submitted: {
    label: "Application Submitted",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-200",
    step: 4,
  },
  admitted: {
    label: "Admitted / Confirmed",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    step: 5,
  },
  not_interested: {
    label: "Closed",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    step: 1,
  },
  lost: {
    label: "Withdrawn",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    step: 1,
  },
};

const APP_STATUS_META: Record<
  string,
  { label: string; badgeClass: string; step: number }
> = {
  draft: {
    label: "Draft",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    step: 1,
  },
  submitted: {
    label: "Submitted",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    step: 2,
  },
  under_review: {
    label: "Under Review",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    step: 3,
  },
  documents_required: {
    label: "Documents Needed",
    badgeClass: "bg-orange-50 text-orange-800 border-orange-200",
    step: 3,
  },
  verified: {
    label: "Verified",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    step: 4,
  },
  forwarded: {
    label: "Forwarded to College",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    step: 4,
  },
  accepted: {
    label: "Accepted",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    step: 5,
  },
  waitlisted: {
    label: "Waitlisted",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    step: 4,
  },
  rejected: {
    label: "Not Selected",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    step: 5,
  },
  withdrawn: {
    label: "Withdrawn",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    step: 1,
  },
};

function formatTimeAgo(dateStr?: string | null): string {
  if (!dateStr) return "Just now";
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function parseEnquiryTitle(enq: any): { collegeTitle: string; programTitle: string | null } {
  const dbCollege = enq.college?.name as string | undefined;
  const dbCourse = enq.course?.name as string | undefined;
  const msg = (enq.enquiry_message as string | null) || "";

  let parsedCollege = "";
  let parsedProgram: string | null = dbCourse || null;

  if (!dbCollege && msg) {
    const cMatch = msg.match(/(?:College|Direct Seat Check):\s*([^|]+)/i);
    if (cMatch?.[1]) {
      const candidate = cMatch[1].trim();
      if (candidate && !/^open to counseling$/i.test(candidate)) {
        parsedCollege = candidate;
      }
    }
  }

  if (!parsedProgram && msg) {
    const pMatch = msg.match(/(?:Program|Target|Stream):\s*([^|]+)/i);
    if (pMatch?.[1]) {
      parsedProgram = pMatch[1].trim();
    }
  }

  return {
    collegeTitle: dbCollege || parsedCollege || "General Admission Guidance",
    programTitle: parsedProgram,
  };
}

export default function ProfilePage() {
  const router = useRouter();
  const { openModal } = useCounselingModal();

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [dashboard, setDashboard] = useState<StudentDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [realtimeFlash, setRealtimeFlash] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [avatarError, setAvatarError] = useState(false);

  // Profile Editor State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [editFullName, setEditFullName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCity, setEditCity] = useState("");
  const [editState, setEditState] = useState("");

  // Academics Editor State
  const [eduLevel, setEduLevel] = useState<
    "10th" | "12th" | "Diploma" | "Undergraduate" | "Postgraduate" | "Doctorate"
  >("12th");
  const [highestQual, setHighestQual] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [boardOrUni, setBoardOrUni] = useState("");
  const [passingYear, setPassingYear] = useState("");
  const [percentageOrCgpa, setPercentageOrCgpa] = useState("");
  const [acadStream, setAcadStream] = useState("");
  const [examName, setExamName] = useState("");
  const [examScore, setExamScore] = useState("");
  const [isSavingAcademics, setIsSavingAcademics] = useState(false);

  // Preferences Editor State
  const [prefStudyLevel, setPrefStudyLevel] = useState("");
  const [prefStream, setPrefStream] = useState("");
  const [prefCollegeType, setPrefCollegeType] = useState("");
  const [prefStudyMode, setPrefStudyMode] = useState("Full-Time");
  const [prefState, setPrefState] = useState("");
  const [prefCity, setPrefCity] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [prefAdmissionYear, setPrefAdmissionYear] = useState("2027");
  const [prefExam, setPrefExam] = useState("");
  const [isSavingPrefs, setIsSavingPrefs] = useState(false);

  const [removingShortlistId, setRemovingShortlistId] = useState<string | null>(null);
  const initializedFormsRef = useRef(false);

  const syncFormStateFromData = useCallback((data: StudentDashboardData, force = false) => {
    if (!force && initializedFormsRef.current) return;
    initializedFormsRef.current = true;

    const p = data.profile;
    setEditFullName(p.full_name || "");
    setEditPhone(p.phone || "");
    setEditCity(p.city || "");
    setEditState(p.state || "");

    if (data.academics) {
      const a = data.academics;
      setEduLevel((a.education_level as any) || "12th");
      setHighestQual(a.highest_qualification || "");
      setInstitutionName(a.institution_name || "");
      setBoardOrUni(a.board_or_university || "");
      setPassingYear(a.passing_year ? String(a.passing_year) : "");
      setPercentageOrCgpa(
        a.percentage_or_cgpa !== null && a.percentage_or_cgpa !== undefined
          ? String(a.percentage_or_cgpa)
          : ""
      );
      setAcadStream(a.stream || "");
      setExamName(a.entrance_exam_name || "");
      setExamScore(a.entrance_exam_score || "");
    }

    if (data.preferences) {
      const pr = data.preferences;
      setPrefStudyLevel(pr.preferred_study_level || "");
      setPrefStream(pr.preferred_stream || "");
      setPrefCollegeType(pr.preferred_college_type || "");
      setPrefStudyMode(pr.preferred_study_mode || "Full-Time");
      setPrefState(pr.preferred_state || "");
      setPrefCity(pr.preferred_city || "");
      setBudgetMax(pr.budget_max ? String(pr.budget_max) : "");
      setPrefAdmissionYear(
        pr.preferred_admission_year ? String(pr.preferred_admission_year) : "2027"
      );
      setPrefExam(pr.entrance_exam_preference || "");
    }
  }, []);

  const refreshDashboard = useCallback(
    async (opts?: { silent?: boolean; forceSyncForms?: boolean; notice?: string }) => {
      if (!opts?.silent) setIsSyncing(true);
      try {
        const dashRes = await getStudentDashboardDataAction();
        if (dashRes.success && dashRes.data) {
          setDashboard(dashRes.data);
          setProfile(dashRes.data.profile as StudentProfile);
          syncFormStateFromData(dashRes.data, Boolean(opts?.forceSyncForms));
          setLastSyncedAt(new Date());
          if (opts?.notice) {
            setRealtimeFlash(opts.notice);
            setTimeout(() => setRealtimeFlash(null), 5000);
          }
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [syncFormStateFromData]
  );

  // Initial load & auth guard
  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function init() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          router.replace("/login?next=/profile");
          return;
        }

        const { data: userRoles } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", user.id);

        const roleList = userRoles?.map((r) => r.role) || [];
        const isStaff =
          roleList.includes("super_admin") ||
          roleList.includes("admin") ||
          roleList.includes("counsellor");

        if (isStaff) {
          router.replace("/admin/dashboard");
          return;
        }

        if (mounted) {
          await refreshDashboard({ forceSyncForms: true });
        }
      } catch (err) {
        console.error("[ProfilePage init error]:", err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    init();
    return () => {
      mounted = false;
    };
  }, [router, refreshDashboard]);

  // Realtime subscriptions + focus + 12s live background sync
  useEffect(() => {
    if (!profile?.id) return;

    const supabase = createClient();
    const userId = profile.id;

    const channel = supabase
      .channel(`student-live-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "leads",
          filter: `student_user_id=eq.${userId}`,
        },
        () => {
          refreshDashboard({
            silent: true,
            notice: "Your admission enquiry status was just updated in real time.",
          });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "applications",
          filter: `student_id=eq.${userId}`,
        },
        () => {
          refreshDashboard({
            silent: true,
            notice: "Your college application status was just updated in real time.",
          });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "student_shortlists",
          filter: `student_id=eq.${userId}`,
        },
        () => {
          refreshDashboard({ silent: true });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `recipient_id=eq.${userId}`,
        },
        () => {
          refreshDashboard({
            silent: true,
            notice: "New advisor update received.",
          });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "profiles",
          filter: `id=eq.${userId}`,
        },
        () => {
          refreshDashboard({ silent: true });
        }
      )
      .subscribe();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        refreshDashboard({ silent: true });
      }
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    const pollInterval = setInterval(() => {
      if (document.visibilityState === "visible") {
        refreshDashboard({ silent: true });
      }
    }, 12000);

    return () => {
      supabase.removeChannel(channel);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      clearInterval(pollInterval);
    };
  }, [profile?.id, refreshDashboard]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(null);
    setIsSavingProfile(true);

    try {
      const combinedLocation = [editCity.trim(), editState.trim()]
        .filter(Boolean)
        .join(", ");
      const result = await updateStudentProfileAction({
        fullName: editFullName,
        phone: editPhone,
        location: combinedLocation || "India",
      });

      if (!result.success) {
        setSaveError(result.error?.message || "Failed to save profile changes.");
        return;
      }

      await refreshDashboard({ forceSyncForms: true });
      setIsEditingProfile(false);
      setSaveSuccess("Contact profile updated & readiness recalculated.");
      setTimeout(() => setSaveSuccess(null), 4000);
    } catch {
      setSaveError("An unexpected error occurred while saving.");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleSaveAcademics = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(null);
    setIsSavingAcademics(true);

    try {
      const res = await updateStudentAcademicsAction({
        educationLevel: eduLevel,
        highestQualification: highestQual || undefined,
        institutionName: institutionName || undefined,
        boardOrUniversity: boardOrUni || undefined,
        passingYear: passingYear ? Number(passingYear) : undefined,
        percentageOrCgpa: percentageOrCgpa ? Number(percentageOrCgpa) : undefined,
        stream: acadStream || undefined,
        entranceExamName: examName || undefined,
        entranceExamScore: examScore || undefined,
      });

      if (!res.success) {
        setSaveError(res.error?.message || "Could not save academic details.");
        return;
      }

      await refreshDashboard({ forceSyncForms: true });
      setSaveSuccess("Academic profile saved! Readiness updated.");
      setTimeout(() => setSaveSuccess(null), 4000);
    } catch {
      setSaveError("Failed to save academic profile.");
    } finally {
      setIsSavingAcademics(false);
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(null);
    setIsSavingPrefs(true);

    try {
      const res = await updateStudentPreferencesAction({
        preferredStudyLevel: prefStudyLevel || undefined,
        preferredStream: prefStream || undefined,
        preferredCollegeType: prefCollegeType || undefined,
        preferredStudyMode: prefStudyMode || undefined,
        preferredState: prefState || undefined,
        preferredCity: prefCity || undefined,
        budgetMax: budgetMax ? Number(budgetMax) : undefined,
        preferredAdmissionYear: prefAdmissionYear ? Number(prefAdmissionYear) : undefined,
        entranceExamPreference: prefExam || undefined,
      });

      if (!res.success) {
        setSaveError(res.error?.message || "Could not save preferences.");
        return;
      }

      await refreshDashboard({ forceSyncForms: true });
      setSaveSuccess("Admission preferences saved! Readiness updated.");
      setTimeout(() => setSaveSuccess(null), 4000);
    } catch {
      setSaveError("Failed to save admission preferences.");
    } finally {
      setIsSavingPrefs(false);
    }
  };

  const handleRemoveShortlist = async (collegeId: string) => {
    setRemovingShortlistId(collegeId);
    try {
      const res = await toggleCollegeShortlistAction(collegeId);
      if (res.success) {
        await refreshDashboard({ silent: true });
      }
    } finally {
      setRemovingShortlistId(null);
    }
  };

  const handleRecommendedAction = (href: string) => {
    if (href === "#edit-profile") {
      setIsEditingProfile(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href === "#academics" || href === "#preferences") {
      setActiveTab("academics");
      window.scrollTo({ top: 320, behavior: "smooth" });
      return;
    }
    router.push(href);
  };

  const handleMarkAllRead = async () => {
    await markAllStudentNotificationsReadAction();
    await refreshDashboard({ silent: true });
  };

  const handleMarkOneRead = async (id: string) => {
    await markStudentNotificationReadAction(id);
    await refreshDashboard({ silent: true });
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-slate-50/70">
        <Loader2 className="w-8 h-8 animate-spin text-[#E31E2B] mb-3" />
        <p className="text-sm font-medium text-slate-600">
          Syncing your live student portal...
        </p>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  const displayName =
    profile.full_name || profile.email.split("@")[0] || "Student";
  const initial = displayName.charAt(0).toUpperCase();
  const completionPct = dashboard?.profileCompletionPercentage ?? 0;

  const enquiries = dashboard?.recentEnquiries || [];
  const applications = dashboard?.recentApplications || [];
  const shortlists = dashboard?.recentShortlists || [];
  const notifications = dashboard?.recentNotifications || [];
  const totalTracked = applications.length + enquiries.length;

  const assignedAdvisor =
    enquiries.find((e) => e.assigned_counsellor?.full_name)?.assigned_counsellor
      ?.full_name ||
    applications.find((a) => a.assigned_counsellor?.full_name)
      ?.assigned_counsellor?.full_name ||
    null;

  return (
    <div className="min-h-screen bg-[#F6F8FC] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Realtime Toast Banner */}
        {realtimeFlash && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3 text-emerald-900 shadow-xs animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <Radio className="w-4 h-4 text-emerald-600 animate-pulse shrink-0" />
              <span>{realtimeFlash}</span>
            </div>
            <button
              type="button"
              onClick={() => setRealtimeFlash(null)}
              className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Global Save Feedback */}
        {saveSuccess && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{saveSuccess}</span>
          </div>
        )}
        {saveError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-xs font-semibold text-rose-800">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{saveError}</span>
          </div>
        )}

        {/* 1. Executive Student Identity Header Card */}
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-7 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              {profile.avatar_url && !avatarError ? (
                <img
                  src={profile.avatar_url}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-red-100 shadow-xs shrink-0"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#E31E2B] to-[#b8111d] text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-sm shrink-0">
                  {initial}
                </div>
              )}

              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#15182D] tracking-tight truncate">
                    {displayName}
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Student
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Sync{" "}
                    {lastSyncedAt
                      ? `(${lastSyncedAt.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })})`
                      : ""}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{profile.email}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {profile.phone || (
                        <button
                          type="button"
                          onClick={() => setIsEditingProfile(true)}
                          className="text-amber-600 font-semibold hover:underline cursor-pointer"
                        >
                          Add mobile number
                        </button>
                      )}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {profile.city || profile.state ? (
                        [profile.city, profile.state].filter(Boolean).join(", ")
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsEditingProfile(true)}
                          className="text-amber-600 font-semibold hover:underline cursor-pointer"
                        >
                          Add city & state
                        </button>
                      )}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => refreshDashboard()}
                disabled={isSyncing}
                title="Refresh application status"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin text-[#E31E2B]" : ""}`}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              {!isEditingProfile && (
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => openModal("Personalized Admission Counselling")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E31E2B] hover:bg-[#c81824] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>Ask Counsellor</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  await logoutAction();
                  router.replace("/login");
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>

          {/* Inline Edit Profile Drawer */}
          {isEditingProfile && (
            <form
              onSubmit={handleSaveProfile}
              className="mt-6 pt-6 border-t border-slate-100 space-y-4 animate-in fade-in duration-200"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#15182D]">
                  Update Student Contact & Location
                </h2>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Mobile / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    placeholder="e.g., Bhubaneswar"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={editState}
                    onChange={(e) => setEditState(e.target.value)}
                    placeholder="e.g., Odisha"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#15182D] hover:bg-black text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSavingProfile ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>{isSavingProfile ? "Saving..." : "Save Contact Profile"}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* 2. 5 Live KPI Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Readiness */}
          <button
            type="button"
            onClick={() => setActiveTab("academics")}
            className="text-left p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-red-200 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500">
                Profile Readiness
              </span>
              <span
                className={`text-sm font-black ${
                  completionPct >= 80
                    ? "text-emerald-600"
                    : completionPct >= 50
                    ? "text-amber-600"
                    : "text-[#E31E2B]"
                }`}
              >
                {completionPct}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  completionPct >= 80
                    ? "bg-emerald-500"
                    : completionPct >= 50
                    ? "bg-amber-500"
                    : "bg-[#E31E2B]"
                }`}
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              {completionPct === 100
                ? "All 5 sections complete"
                : `${dashboard?.missingProfileFields?.length || 0} item(s) left to 100%`}
            </p>
          </button>

          {/* Shortlisted Colleges */}
          <button
            type="button"
            onClick={() => setActiveTab("shortlist")}
            className="text-left p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-red-200 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Shortlisted</span>
              <div className="w-7 h-7 rounded-lg bg-red-50 text-[#E31E2B] flex items-center justify-center">
                <BookmarkCheck className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-extrabold text-[#15182D]">
              {dashboard?.shortlistedCollegesCount || 0}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Verified colleges saved
            </p>
          </button>

          {/* Applications & Enquiries */}
          <button
            type="button"
            onClick={() => setActiveTab("applications")}
            className="text-left p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-emerald-200 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Applications</span>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-extrabold text-[#15182D]">
              {totalTracked}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              {applications.length} formal • {enquiries.length} enquiries
            </p>
          </button>

          {/* Dedicated Advisor */}
          <button
            type="button"
            onClick={() => setActiveTab("applications")}
            className="text-left p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-indigo-200 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Advisor Desk</span>
              <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <UserCheck className="w-4 h-4" />
              </div>
            </div>
            <p className="text-sm font-extrabold text-[#15182D] truncate">
              {assignedAdvisor || "Auto-Assign Ready"}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              {assignedAdvisor ? "Assigned admission counsellor" : "Assigned on enquiry"}
            </p>
          </button>

          {/* Unread Alerts */}
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className="text-left p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-amber-200 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Live Alerts</span>
              <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-extrabold text-[#15182D]">
              {dashboard?.unreadNotificationsCount || 0}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Unread counsellor updates
            </p>
          </button>
        </div>

        {/* 3. Navigation Tabs (2x2 clean grid on mobile, zero horizontal scroll) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 pb-1">
          {(
            [
              { id: "overview", label: "Dashboard Overview" },
              { id: "applications", label: `Applications & Status (${totalTracked})` },
              {
                id: "shortlist",
                label: `Shortlisted Colleges (${shortlists.length})`,
              },
              {
                id: "academics",
                label: `Academics & Preferences (${completionPct}%)`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#15182D] text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 4. OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Recommended Steps if Profile Incomplete */}
            {dashboard?.recommendedSteps && dashboard.recommendedSteps.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#15182D]">
                    Complete Your Admission Profile
                  </h2>
                  <span className="text-xs font-medium text-slate-500">
                    Boosts counsellor accuracy & eligibility matches
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {dashboard.recommendedSteps.slice(0, 3).map((step, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleRecommendedAction(step.href)}
                      className="text-left group p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-red-200 hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#E31E2B] bg-red-50 px-2 py-0.5 rounded-md">
                            Step {idx + 1}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#E31E2B] transition-colors" />
                        </div>
                        <h3 className="text-sm font-bold text-[#15182D] group-hover:text-[#E31E2B] transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#15182D] group-hover:text-[#E31E2B] inline-flex items-center gap-1">
                        Complete Now <ArrowRight className="w-3 h-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Applications/Enquiries + Live Notifications Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Live Application & Counselling Tracker */}
              <div className="lg:col-span-2 rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#15182D] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#E31E2B]" />
                      Live College Applications & Enquiries
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Updates made by your assigned counsellor appear here in real time.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("applications")}
                    className="text-xs font-bold text-[#E31E2B] hover:underline cursor-pointer shrink-0"
                  >
                    View all
                  </button>
                </div>

                {totalTracked > 0 ? (
                  <div className="space-y-3">
                    {applications.slice(0, 3).map((app: any) => {
                      const meta =
                        APP_STATUS_META[app.application_status] || APP_STATUS_META.submitted;
                      return (
                        <div
                          key={app.id}
                          className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                                  #{app.application_number}
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  Updated {formatTimeAgo(app.updated_at)}
                                </span>
                              </div>
                              <Link
                                href={`/colleges/${app.college?.slug || ""}`}
                                className="text-sm font-bold text-[#15182D] hover:text-[#E31E2B] transition-colors block mt-1 truncate"
                              >
                                {app.college?.name || "Partner University"}
                              </Link>
                              <p className="text-xs text-slate-500 truncate">
                                {app.college_course?.course_name_override ||
                                  app.college_course?.courses?.name ||
                                  "Degree Program"}
                              </p>
                            </div>
                            <span
                              className={`text-[11px] font-bold px-3 py-1 rounded-full border shrink-0 self-start sm:self-center ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          </div>

                          {(app.review_notes || app.decision_reason || app.assigned_counsellor?.full_name) && (
                            <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                              {app.assigned_counsellor?.full_name && (
                                <span className="inline-flex items-center gap-1 font-medium">
                                  <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                                  Advisor: {app.assigned_counsellor.full_name}
                                </span>
                              )}
                              {(app.decision_reason || app.review_notes) && (
                                <span className="text-slate-700 italic">
                                  “{app.decision_reason || app.review_notes}”
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {enquiries.slice(0, 4).map((enq: any) => {
                      const meta = LEAD_STATUS_META[enq.status] || LEAD_STATUS_META.new;
                      const { collegeTitle, programTitle } = parseEnquiryTitle(enq);
                      return (
                        <div
                          key={enq.id}
                          className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 space-y-2.5"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="min-w-0">
                              {enq.college?.slug ? (
                                <Link
                                  href={`/colleges/${enq.college.slug}`}
                                  className="text-sm font-bold text-[#15182D] hover:text-[#E31E2B] transition-colors block truncate"
                                >
                                  {collegeTitle}
                                </Link>
                              ) : (
                                <p className="text-sm font-bold text-[#15182D] truncate">
                                  {collegeTitle}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                                {programTitle && <span>{programTitle}</span>}
                                <span>•</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  Updated {formatTimeAgo(enq.updated_at || enq.created_at)}
                                </span>
                              </div>
                            </div>

                            <span
                              className={`text-[11px] font-bold px-3 py-1 rounded-full border shrink-0 self-start sm:self-center ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          </div>

                          {/* 5-step progress indicator */}
                          <div className="grid grid-cols-5 gap-1 pt-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <div
                                key={s}
                                className={`h-1.5 rounded-full transition-colors ${
                                  s <= meta.step ? "bg-emerald-500" : "bg-slate-200"
                                }`}
                              />
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                            <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                              <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                              {enq.assigned_counsellor?.full_name
                                ? `Counsellor: ${enq.assigned_counsellor.full_name}`
                                : "Counsellor: Assigning"}
                            </span>
                            {enq.status_reason && (
                              <span className="text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-[11px]">
                                Note: {enq.status_reason}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-10 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      No applications or college enquiries yet
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Apply to any partner college and track counsellor feedback, cutoffs, and seat allocation right here.
                    </p>
                    <div className="pt-1 flex items-center justify-center gap-2">
                      <Link
                        href="/colleges"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#15182D] hover:bg-black text-white text-xs font-bold"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        Browse Colleges
                      </Link>
                      <button
                        type="button"
                        onClick={() => openModal("Admission Counselling")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 text-[#E31E2B] hover:bg-red-100 text-xs font-bold cursor-pointer"
                      >
                        Quick Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Real-time Advisor Notifications Panel */}
              <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="text-base font-bold text-[#15182D] flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-500" />
                      Advisor Updates
                    </h2>
                    {(dashboard?.unreadNotificationsCount || 0) > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-[11px] font-bold text-[#E31E2B] hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  {notifications.length > 0 ? (
                    <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                      {notifications.map((n: any) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            if (!n.is_read) handleMarkOneRead(n.id);
                          }}
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${
                            n.is_read
                              ? "bg-slate-50/60 border-slate-200/60 opacity-80"
                              : "bg-red-50/40 border-red-200/80"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-bold text-[#15182D]">
                              {n.title}
                            </p>
                            {!n.is_read && (
                              <span className="w-2 h-2 rounded-full bg-[#E31E2B] shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                            {n.message}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1.5">
                            {formatTimeAgo(n.created_at)}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 space-y-2">
                      <MessageSquare className="w-7 h-7 text-slate-300 mx-auto" />
                      <p className="text-xs text-slate-500">
                        Advisor notes and status alerts appear here automatically.
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => openModal("Direct Counsellor Callback")}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    Request Counsellor Callback
                  </button>
                </div>
              </div>
            </div>

            {/* Saved Shortlisted Colleges Preview */}
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-[#15182D] flex items-center gap-2">
                    <BookmarkCheck className="w-4 h-4 text-[#E31E2B]" />
                    Shortlisted Colleges ({shortlists.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Save campuses while browsing `/colleges` to compare and apply anytime.
                  </p>
                </div>
                <Link
                  href="/colleges"
                  className="text-xs font-bold text-[#E31E2B] hover:underline shrink-0"
                >
                  Explore colleges →
                </Link>
              </div>

              {shortlists.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {shortlists.slice(0, 6).map((item: any) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-sm font-black text-[#E31E2B] shrink-0 overflow-hidden">
                            {item.college?.logo_url ? (
                              <img
                                src={item.college.logo_url}
                                alt={item.college.name}
                                className="w-full h-full object-contain p-1"
                              />
                            ) : (
                              (item.college?.name || "C").charAt(0)
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/colleges/${item.college?.slug || ""}`}
                              className="text-xs font-bold text-[#15182D] hover:text-[#E31E2B] line-clamp-2"
                            >
                              {item.college?.name}
                            </Link>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">
                              {[item.college?.city, item.college?.state]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveShortlist(item.college?.id)}
                          disabled={removingShortlistId === item.college?.id}
                          title="Remove from shortlist"
                          className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70">
                        <button
                          type="button"
                          onClick={() =>
                            openModal(
                              `Direct Admission: ${item.college?.name || "Campus"}`
                            )
                          }
                          className="flex-1 py-2 px-3 rounded-lg bg-[#E31E2B] hover:bg-[#c81824] text-white text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          Apply Now
                        </button>
                        <Link
                          href={`/colleges/${item.college?.slug || ""}`}
                          className="py-2 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700 transition-colors"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 space-y-2.5">
                  <p className="text-xs text-slate-500">
                    You haven’t shortlisted any colleges yet. Click the bookmark button on any campus card!
                  </p>
                  <Link
                    href="/colleges"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#15182D] hover:bg-black text-white text-xs font-bold transition-colors"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Explore Partner Campuses</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. FULL APPLICATIONS & STATUS TAB */}
        {activeTab === "applications" && (
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#15182D]">
                  Real-Time Application & Enquiry Status Tracker
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Every campus you applied to or enquired about is synced directly with Aspirant Vision CRM.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModal("New Campus Application")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E31E2B] hover:bg-[#c81824] text-white text-xs font-bold cursor-pointer self-start sm:self-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Apply to Another College</span>
              </button>
            </div>

            {totalTracked === 0 ? (
              <div className="text-center py-12 space-y-3">
                <FileText className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-700">
                  No applications found for {profile.email}
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Submit an application on any college page or via “Ask Counsellor” and your real-time progress bar will appear automatically.
                </p>
                <Link
                  href="/colleges"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#15182D] text-white text-xs font-bold"
                >
                  Browse Verified Colleges
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app: any) => {
                  const meta =
                    APP_STATUS_META[app.application_status] || APP_STATUS_META.submitted;
                  return (
                    <div
                      key={app.id}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                              Formal Application #{app.application_number}
                            </span>
                            <span className="text-xs text-slate-400">
                              Updated {formatTimeAgo(app.updated_at)}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#15182D]">
                            {app.college?.name || "Partner University"}
                          </h3>
                          <p className="text-xs text-slate-600">
                            {app.college_course?.course_name_override ||
                              app.college_course?.courses?.name ||
                              "Selected Program"}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-bold px-3.5 py-1.5 rounded-full border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5">
                        {["Draft", "Submitted", "Review", "Verified", "Decision"].map(
                          (lbl, idx) => (
                            <div key={lbl} className="space-y-1">
                              <div
                                className={`h-2 rounded-full ${
                                  idx + 1 <= meta.step ? "bg-emerald-500" : "bg-slate-200"
                                }`}
                              />
                              <span className="text-[10px] font-semibold text-slate-500 block">
                                {lbl}
                              </span>
                            </div>
                          )
                        )}
                      </div>

                      {(app.assigned_counsellor?.full_name ||
                        app.review_notes ||
                        app.decision_reason) && (
                        <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong>Assigned Advisor:</strong>{" "}
                            {app.assigned_counsellor?.full_name || "Admissions Desk"}
                          </span>
                          {(app.decision_reason || app.review_notes) && (
                            <span className="text-slate-600">
                              <strong>Update Note:</strong>{" "}
                              {app.decision_reason || app.review_notes}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {enquiries.map((enq: any) => {
                  const meta = LEAD_STATUS_META[enq.status] || LEAD_STATUS_META.new;
                  const { collegeTitle, programTitle } = parseEnquiryTitle(enq);
                  return (
                    <div
                      key={enq.id}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                              Admission Counselling Record
                            </span>
                            <span className="text-xs text-slate-400">
                              Updated {formatTimeAgo(enq.updated_at || enq.created_at)}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#15182D]">
                            {collegeTitle}
                          </h3>
                          {programTitle && (
                            <p className="text-xs text-slate-600 mt-0.5">
                              Program: {programTitle}
                            </p>
                          )}
                        </div>
                        <span
                          className={`text-xs font-bold px-3.5 py-1.5 rounded-full border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5">
                        {[
                          "Received",
                          "Contacted",
                          "Counselling",
                          "Application",
                          "Admitted",
                        ].map((lbl, idx) => (
                          <div key={lbl} className="space-y-1">
                            <div
                              className={`h-2 rounded-full ${
                                idx + 1 <= meta.step ? "bg-emerald-500" : "bg-slate-200"
                              }`}
                            />
                            <span className="text-[10px] font-semibold text-slate-500 block">
                              {lbl}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
                        <span>
                          <strong>Assigned Counsellor:</strong>{" "}
                          {enq.assigned_counsellor?.full_name || "Being Assigned"}
                        </span>
                        {enq.status_reason && (
                          <span className="text-slate-700">
                            <strong>Counsellor Remark:</strong> {enq.status_reason}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 6. SHORTLISTED COLLEGES TAB */}
        {activeTab === "shortlist" && (
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#15182D]">
                  Your Shortlisted Colleges ({shortlists.length})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Real campuses bookmarked by your account for cutoffs, fees & admission counselling.
                </p>
              </div>
              <Link
                href="/colleges"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#15182D] text-white text-xs font-bold self-start sm:self-auto"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Add More Colleges</span>
              </Link>
            </div>

            {shortlists.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <BookmarkCheck className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-700">
                  Your shortlist is empty
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Tap the bookmark icon on any college card in our verified catalog to save it here.
                </p>
                <Link
                  href="/colleges"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E31E2B] text-white text-xs font-bold"
                >
                  Explore Verified Colleges
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {shortlists.map((item: any) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-base font-black text-[#E31E2B] shrink-0 overflow-hidden">
                            {item.college?.logo_url ? (
                              <img
                                src={item.college.logo_url}
                                alt={item.college.name}
                                className="w-full h-full object-contain p-1"
                              />
                            ) : (
                              (item.college?.name || "C").charAt(0)
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/colleges/${item.college?.slug || ""}`}
                              className="text-sm font-bold text-[#15182D] hover:text-[#E31E2B] line-clamp-2"
                            >
                              {item.college?.name}
                            </Link>
                            <p className="text-xs text-slate-500 truncate mt-0.5">
                              {[item.college?.city, item.college?.state]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveShortlist(item.college?.id)}
                          disabled={removingShortlistId === item.college?.id}
                          title="Remove from shortlist"
                          className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        {item.college?.college_type && (
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-700">
                            {item.college.college_type}
                          </span>
                        )}
                        {item.college?.nirf_rank && (
                          <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 font-bold text-amber-800">
                            NIRF #{item.college.nirf_rank}
                          </span>
                        )}
                        {item.college?.average_placement && (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 font-bold text-emerald-700">
                            Avg ₹{item.college.average_placement} LPA
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() =>
                          openModal(`Direct Admission: ${item.college?.name || "Campus"}`)
                        }
                        className="flex-1 py-2 px-3 rounded-xl bg-[#E31E2B] hover:bg-[#c81824] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        Apply Now
                      </button>
                      <Link
                        href={`/colleges/${item.college?.slug || ""}`}
                        className="py-2 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
                      >
                        Full Profile
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 7. ACADEMICS & PREFERENCES TAB */}
        {activeTab === "academics" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Academic History Form */}
            <form
              onSubmit={handleSaveAcademics}
              className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4"
            >
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-[#15182D] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#E31E2B]" />
                  Academic History & Entrance Scores
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Required to reach 100% profile readiness and verify college cutoffs (+20%).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Current / Highest Level
                  </label>
                  <select
                    value={eduLevel}
                    onChange={(e) => setEduLevel(e.target.value as any)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  >
                    <option value="12th">Class 12th / Higher Secondary</option>
                    <option value="Undergraduate">Undergraduate (Bachelor’s)</option>
                    <option value="Postgraduate">Postgraduate (Master’s)</option>
                    <option value="Diploma">Diploma</option>
                    <option value="10th">Class 10th</option>
                    <option value="Doctorate">Doctorate</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Stream / Specialization
                  </label>
                  <input
                    type="text"
                    value={acadStream}
                    onChange={(e) => setAcadStream(e.target.value)}
                    placeholder="e.g., PCM / Commerce / CSE"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    School / College Name
                  </label>
                  <input
                    type="text"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="Your last school or college"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Board / University
                  </label>
                  <input
                    type="text"
                    value={boardOrUni}
                    onChange={(e) => setBoardOrUni(e.target.value)}
                    placeholder="e.g., CBSE, CHSE, BPUT"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Percentage / Marks %
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={percentageOrCgpa}
                    onChange={(e) => setPercentageOrCgpa(e.target.value)}
                    placeholder="e.g., 86.5"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Passing Year
                  </label>
                  <input
                    type="number"
                    min="1995"
                    max="2035"
                    value={passingYear}
                    onChange={(e) => setPassingYear(e.target.value)}
                    placeholder="e.g., 2025"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Appeared Exam
                  </label>
                  <input
                    type="text"
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    placeholder="e.g., JEE Main, CAT, NEET, OJEE"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Rank / Percentile Score
                  </label>
                  <input
                    type="text"
                    value={examScore}
                    onChange={(e) => setExamScore(e.target.value)}
                    placeholder="e.g., 92%ile / AIR 48000"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSavingAcademics}
                className="w-full h-10 rounded-xl bg-[#15182D] hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSavingAcademics ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
                <span>
                  {isSavingAcademics ? "Saving Academics..." : "Save Academic History"}
                </span>
              </button>
            </form>

            {/* Admission Preferences Form */}
            <form
              onSubmit={handleSavePreferences}
              className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4"
            >
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-[#15182D] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#E31E2B]" />
                  Admission & Career Preferences
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Personalizes college recommendations & unlocks 100% readiness (+20%).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Preferred Stream / Course
                  </label>
                  <select
                    value={prefStream}
                    onChange={(e) => setPrefStream(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  >
                    <option value="">Select target stream...</option>
                    <option value="Engineering">Engineering (B.Tech / M.Tech)</option>
                    <option value="Management">Management (MBA / PGDM / BBA)</option>
                    <option value="Medical">Medical & Allied Health</option>
                    <option value="Law">Law (LLB / BA LLB)</option>
                    <option value="Computer Applications">BCA / MCA</option>
                    <option value="Pharmacy">Pharmacy (B.Pharm / M.Pharm)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Study Level
                  </label>
                  <select
                    value={prefStudyLevel}
                    onChange={(e) => setPrefStudyLevel(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  >
                    <option value="">Select study level...</option>
                    <option value="Undergraduate">Undergraduate (UG)</option>
                    <option value="Postgraduate">Postgraduate (PG)</option>
                    <option value="Diploma">Diploma / Certificate</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Preferred State
                  </label>
                  <input
                    type="text"
                    value={prefState}
                    onChange={(e) => setPrefState(e.target.value)}
                    placeholder="e.g., Odisha, Karnataka, Delhi NCR"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Preferred City
                  </label>
                  <input
                    type="text"
                    value={prefCity}
                    onChange={(e) => setPrefCity(e.target.value)}
                    placeholder="e.g., Bhubaneswar, Bengaluru"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Campus Ownership Type
                  </label>
                  <select
                    value={prefCollegeType}
                    onChange={(e) => setPrefCollegeType(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  >
                    <option value="">Any Ownership</option>
                    <option value="Government">Government / Public</option>
                    <option value="Private">Private University</option>
                    <option value="Deemed">Deemed University</option>
                    <option value="Autonomous">Autonomous Institute</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Max Annual Fee Budget (INR)
                  </label>
                  <input
                    type="number"
                    step="50000"
                    min="0"
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                    placeholder="e.g., 500000"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Target Entrance Exam
                  </label>
                  <input
                    type="text"
                    value={prefExam}
                    onChange={(e) => setPrefExam(e.target.value)}
                    placeholder="e.g., JEE Main, CAT, Direct Merit"
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Admission Intake Year
                  </label>
                  <select
                    value={prefAdmissionYear}
                    onChange={(e) => setPrefAdmissionYear(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#E31E2B] text-xs font-medium outline-none"
                  >
                    <option value="2027">2027–27 Session</option>
                    <option value="2027">2027–28 Session</option>
                    <option value="2028">2028–29 Session</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSavingPrefs}
                className="w-full h-10 rounded-xl bg-[#E31E2B] hover:bg-[#c81824] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSavingPrefs ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
                <span>
                  {isSavingPrefs ? "Saving Preferences..." : "Save Admission Preferences"}
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
