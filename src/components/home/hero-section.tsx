"use client";

import React, { useState, useEffect, useRef, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Search,
  MapPin,
  ArrowRight,
  Landmark,
  GraduationCap,
  FileText,
  Sparkles,
  Building2,
  Loader2,
  X,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import {
  getLiveSearchSuggestionsAction,
  LiveSearchResults,
  LiveSearchSuggestion,
} from "@/lib/search/actions";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    image: "/images/auth/campus_modern.jpg",
    alt: "Modern University Campus",
    line1: "Discover. Compare. Apply.",
    line2: "Get Admitted.",
    sub: "Find top colleges, compare courses, and get 1-on-1 admission guidance across India.",
  },
  {
    image: "/images/featured_college.webp",
    alt: "Premier Academic Campus",
    line1: "2,500+ Verified Campuses.",
    line2: "One Clear Path.",
    sub: "Explore verified fees, NIRF rankings, and placement records before you decide.",
  },
  {
    image: "/images/feature_college.webp",
    alt: "University Architecture",
    line1: "Honest 1-on-1 Guidance.",
    line2: "Zero Guesswork.",
    sub: "Connect with senior academic advisors for personalised college shortlisting.",
  },
];

export function HeroSection() {
  const router = useRouter();
  const { openModal } = useCounselingModal();

  const [slideIndex, setSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"colleges" | "courses" | "exams">("colleges");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All India");

  // Autocomplete state
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<LiveSearchResults | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const popularSearches: Array<{ label: string; href: string }> = [
    { label: "Engineering", href: "/colleges?type=Engineering" },
    { label: "Management", href: "/colleges?type=Management" },
    { label: "Medical", href: "/colleges?type=Medical" },
    { label: "Law", href: "/colleges?type=Law" },
    { label: "Design", href: "/colleges?type=Design" },
  ];

  // Flat list of visible suggestions for keyboard navigation (up/down/enter)
  const flattenedSuggestions: LiveSearchSuggestion[] = React.useMemo(() => {
    if (!suggestions) return [];
    if (activeTab === "courses") {
      return [...suggestions.courses, ...suggestions.colleges, ...suggestions.exams];
    }
    if (activeTab === "exams") {
      return [...suggestions.exams, ...suggestions.colleges, ...suggestions.courses];
    }
    return [...suggestions.colleges, ...suggestions.courses, ...suggestions.exams];
  }, [suggestions, activeTab]);

  // Fetch live suggestions from database
  const fetchSuggestions = React.useCallback(
    async (query: string, loc: string, tab: "colleges" | "courses" | "exams") => {
      setIsLoading(true);
      try {
        const res = await getLiveSearchSuggestionsAction(query, {
          location: loc,
          tab,
        });
        if (res.success && res.data) {
          setSuggestions(res.data);
        }
      } catch (err) {
        console.error("Live search failed:", err);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Debounce user keystrokes (only fetch when user types something)
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (!searchQuery.trim()) {
      setSuggestions(null);
      setIsOpen(false);
      return;
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchSuggestions(searchQuery, selectedLocation, activeTab);
    }, 180);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchQuery, selectedLocation, activeTab, fetchSuggestions]);

  // Auto-rotate hero slides & text every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Dismiss dropdown on outside clicks
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Form search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);

    // If an item was highlighted with keyboard arrows, navigate directly to it
    if (selectedIndex >= 0 && flattenedSuggestions[selectedIndex]) {
      const selected = flattenedSuggestions[selectedIndex];
      router.push(selected.href);
      return;
    }

    const trimmed = searchQuery.trim();

    if (!trimmed) {
      if (activeTab === "courses") {
        router.push("/courses");
      } else if (activeTab === "exams") {
        router.push("/colleges");
      } else {
        if (selectedLocation && selectedLocation !== "All India") {
          router.push(`/colleges?search=${encodeURIComponent(selectedLocation)}`);
        } else {
          router.push("/colleges");
        }
      }
      return;
    }

    if (activeTab === "courses") {
      router.push(`/courses?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push(`/colleges?search=${encodeURIComponent(trimmed)}`);
    }
  };

  // Keyboard navigation inside search dropdown
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || flattenedSuggestions.length === 0) {
      if (e.key === "ArrowDown") {
        setIsOpen(true);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < flattenedSuggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : flattenedSuggestions.length - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setSelectedIndex(-1);
    }
  };

  const handleSelectItem = (item: LiveSearchSuggestion) => {
    setIsOpen(false);
    setSearchQuery(item.title);
    router.push(item.href);
  };

  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[600px] flex items-center justify-center overflow-x-clip bg-slate-900">
      {/* 1. ANIMATED 3-SLIDE UNIVERSITY CAMPUS BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-out",
              idx === slideIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
            )}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-slate-950/60" />
      </div>

      {/* 2. CENTERED HERO CONTENT LAYER */}
      <div className="relative w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:pt-12 lg:pb-18">
        <div className="max-w-3xl mx-auto text-center space-y-3.5 sm:space-y-5 relative min-w-0">
          {/* Eyebrow Trust Badge */}
          <div className="relative z-10 flex justify-center">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#E7E9F0] text-[11px] sm:text-xs font-bold text-[#E31E2B] shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E31E2B]" />
              <span>India&apos;s Trusted College Admission Partner</span>
            </div>
          </div>

          {/* Auto-Rotating Headline & Subtitle */}
          <div key={slideIndex} className="relative z-10 space-y-2.5 animate-in fade-in duration-700">
            <h1 className="font-display text-[28px] sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.14] tracking-tight drop-shadow-sm">
              {HERO_SLIDES[slideIndex].line1} <br />
              <span className="text-[#FF4D58]">
                {HERO_SLIDES[slideIndex].line2}
              </span>
            </h1>

            <p className="font-body text-xs sm:text-base text-slate-200 font-medium leading-relaxed max-w-xl mx-auto">
              {HERO_SLIDES[slideIndex].sub}
            </p>
          </div>

          {/* Centered Search Engine Module */}
          <div
            ref={containerRef}
            className="relative bg-white rounded-2xl sm:rounded-3xl p-2.5 sm:p-5 max-w-2xl mx-auto text-left border border-[#E7E9F0] shadow-2xl z-30 min-w-0"
          >
            {/* Search Category Tabs with Skeuomorphic Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 pb-2 border-b border-gray-100">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("colleges");
                  setSelectedIndex(-1);
                }}
                className={cn(
                  "flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all",
                  activeTab === "colleges"
                    ? "tactile-btn-red text-white"
                    : "tactile-pill text-[#687086] hover:text-[#15182D]"
                )}
              >
                <Landmark className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Colleges</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("courses");
                  setSelectedIndex(-1);
                }}
                className={cn(
                  "flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all",
                  activeTab === "courses"
                    ? "tactile-btn-red text-white"
                    : "tactile-pill text-[#687086] hover:text-[#15182D]"
                )}
              >
                <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Courses</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("exams");
                  setSelectedIndex(-1);
                }}
                className={cn(
                  "flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all",
                  activeTab === "exams"
                    ? "tactile-btn-red text-white"
                    : "tactile-pill text-[#687086] hover:text-[#15182D]"
                )}
              >
                <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Exams</span>
              </button>
            </div>

            {/* Input & Location Row with Tactile Well */}
            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2 bg-[#F7F8FC] rounded-xl sm:rounded-2xl p-1 sm:p-1.5 border border-[#E7E9F0] shadow-inner"
            >
              {/* Search text input */}
              <div className="relative flex-1 min-w-0 flex items-center">
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 absolute left-3 pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchQuery(val);
                    if (val.trim().length > 0) {
                      setIsOpen(true);
                    } else {
                      setIsOpen(false);
                      setSuggestions(null);
                    }
                  }}
                  onFocus={() => {
                    if (searchQuery.trim().length > 0) {
                      setIsOpen(true);
                    }
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    activeTab === "courses"
                      ? "Search courses or entrance exams (e.g. B.Tech, MBA, MBBS, JEE Main)"
                      : activeTab === "exams"
                      ? "Search entrance exams (e.g. JEE Main, CAT, NEET, CLAT, OJEE)"
                      : "Search colleges, courses or entrance exams (e.g. KIIT, RVCE, XLRI, JEE Main)"
                  }
                  className="w-full pl-8 sm:pl-10 pr-8 py-2 sm:py-2.5 text-xs sm:text-sm bg-transparent outline-none text-[#15182D] placeholder:text-[#687086] font-medium"
                />

                {/* Clear button or loading indicator */}
                <div className="absolute right-2.5 flex items-center gap-1">
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 text-gray-400 animate-spin" />
                  ) : searchQuery ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setSuggestions(null);
                        setIsOpen(false);
                        setSelectedIndex(-1);
                        inputRef.current?.focus();
                      }}
                      className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
                      aria-label="Clear search"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Location Selector */}
              <div className="flex items-center gap-1.5 border-t sm:border-t-0 sm:border-l border-gray-200 px-2 sm:px-3 py-1.5 sm:py-0 min-w-0">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E31E2B] shrink-0" />
                <select
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value);
                    if (searchQuery.trim().length > 0) {
                      setIsOpen(true);
                    }
                  }}
                  className="w-full sm:w-auto bg-transparent text-[11px] sm:text-xs font-semibold text-[#15182D] outline-none cursor-pointer"
                >
                  <option value="All India">All India</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Gujarat">Gujarat</option>
                </select>
              </div>

              {/* Red Tactile Search Button */}
              <button
                type="submit"
                className="tactile-btn-red text-white py-2.5 px-4 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl flex items-center justify-center gap-2 shrink-0 font-bold text-xs sm:text-sm whitespace-nowrap cursor-pointer"
                aria-label="Search Colleges"
              >
                <span>
                  {activeTab === "courses" ? "Search Courses" : activeTab === "exams" ? "Search Exams" : "Search Colleges"}
                </span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </button>
            </form>

            {/* LIVE AUTOCOMPLETE DROPDOWN POPOVER (only when user types) */}
            {isOpen && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-white rounded-2xl shadow-xl border border-[#E7E9F0] overflow-hidden max-h-[340px] flex flex-col">
                {isLoading && (
                  <div className="px-4 py-2 bg-[#FAFBFD] flex items-center gap-1.5 text-[11px] text-[#E31E2B] font-semibold border-b border-gray-100">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Searching...</span>
                  </div>
                )}

                {/* Suggestions List Body */}
                <div className="overflow-y-auto flex-1 p-2 space-y-3">
                  {/* Empty State */}
                  {!isLoading && flattenedSuggestions.length === 0 && searchQuery.trim() && (
                    <div className="py-6 px-4 text-center space-y-3">
                      <p className="text-xs text-[#687086]">
                        No exact match for <strong className="text-[#15182D]">&quot;{searchQuery}&quot;</strong> in our database.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            router.push(`/colleges?search=${encodeURIComponent(searchQuery)}`);
                          }}
                          className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-[#15182D] text-xs font-semibold rounded-lg transition-colors"
                        >
                          Search All Colleges
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            openModal(`General Search: ${searchQuery}`);
                          }}
                          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-[#E31E2B] text-xs font-semibold rounded-lg transition-colors"
                        >
                          Request Free Counselling
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 1. COLLEGES SECTION */}
                  {suggestions && suggestions.colleges.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                        <Landmark className="w-3 h-3 text-[#E31E2B]" />
                        <span>Colleges &amp; Universities ({suggestions.colleges.length})</span>
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {suggestions.colleges.map((col) => {
                          const idx = flattenedSuggestions.findIndex((x) => x.id === col.id && x.type === col.type);
                          const isSelected = idx === selectedIndex;
                          return (
                            <button
                              key={`col-${col.id}`}
                              type="button"
                              onClick={() => handleSelectItem(col)}
                              onMouseEnter={() => setSelectedIndex(idx)}
                              className={cn(
                                "w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-3 transition-colors",
                                isSelected ? "bg-red-50/80 border border-red-200/60" : "hover:bg-gray-50"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-gray-100 border border-gray-200/80 flex items-center justify-center shrink-0 overflow-hidden text-gray-600">
                                  {col.logoUrl ? (
                                    <Image
                                      src={col.logoUrl}
                                      alt={col.title}
                                      width={32}
                                      height={32}
                                      className="object-contain w-full h-full p-0.5"
                                    />
                                  ) : (
                                    <Building2 className="w-4 h-4 text-[#E31E2B]" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#15182D] truncate">
                                    {col.title}
                                  </div>
                                  <div className="text-[11px] text-[#687086] truncate">
                                    {col.subtitle}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {col.badge && (
                                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                                    {col.badge}
                                  </span>
                                )}
                                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 2. COURSES SECTION */}
                  {suggestions && suggestions.courses.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                        <GraduationCap className="w-3 h-3 text-blue-600" />
                        <span>Degree Curricula &amp; Programs ({suggestions.courses.length})</span>
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {suggestions.courses.map((crs) => {
                          const idx = flattenedSuggestions.findIndex((x) => x.id === crs.id && x.type === crs.type);
                          const isSelected = idx === selectedIndex;
                          return (
                            <button
                              key={`crs-${crs.id}`}
                              type="button"
                              onClick={() => handleSelectItem(crs)}
                              onMouseEnter={() => setSelectedIndex(idx)}
                              className={cn(
                                "w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-3 transition-colors",
                                isSelected ? "bg-blue-50/80 border border-blue-200/60" : "hover:bg-gray-50"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200/80 flex items-center justify-center shrink-0 text-blue-600">
                                  <GraduationCap className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#15182D] truncate">
                                    {crs.title}
                                  </div>
                                  <div className="text-[11px] text-[#687086] truncate">
                                    {crs.subtitle}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {crs.badge && (
                                  <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                                    {crs.badge}
                                  </span>
                                )}
                                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 3. ENTRANCE EXAMS SECTION */}
                  {suggestions && suggestions.exams.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                        <FileText className="w-3 h-3 text-amber-600" />
                        <span>Entrance Examinations ({suggestions.exams.length})</span>
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {suggestions.exams.map((exm) => {
                          const idx = flattenedSuggestions.findIndex((x) => x.id === exm.id && x.type === exm.type);
                          const isSelected = idx === selectedIndex;
                          return (
                            <button
                              key={`exm-${exm.id}`}
                              type="button"
                              onClick={() => handleSelectItem(exm)}
                              onMouseEnter={() => setSelectedIndex(idx)}
                              className={cn(
                                "w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-3 transition-colors",
                                isSelected ? "bg-amber-50/80 border border-amber-200/60" : "hover:bg-gray-50"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center justify-center shrink-0 text-amber-600 font-bold text-[11px]">
                                  {exm.title.slice(0, 3)}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#15182D] truncate">
                                    {exm.title}
                                  </div>
                                  <div className="text-[11px] text-[#687086] truncate">
                                    {exm.subtitle}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {exm.badge && (
                                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">
                                    {exm.badge}
                                  </span>
                                )}
                                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="px-3.5 py-2 bg-[#FAFBFD] flex items-center justify-end border-t border-gray-100">
                  <button
                    type="button"
                    onClick={(e) => handleSearch(e)}
                    className="text-xs font-bold text-[#E31E2B] hover:text-red-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View all results</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Popular Searches Tactile Chips */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2 sm:pt-3 px-0.5 text-xs">
              <span className="text-[#15182D] font-bold text-[10px] sm:text-[11px]">Popular:</span>
              <Link
                href="/mba"
                className="tactile-pill px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md sm:rounded-lg text-[#E31E2B] bg-red-50 font-bold text-[10px] sm:text-[11px] transition-colors flex items-center gap-1 hover:bg-red-100 border border-red-200/60"
              >
                <Sparkles className="w-3 h-3" />
                <span>MBA &amp; PGDM</span>
              </Link>
              {popularSearches.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setSearchQuery(item.label);
                    router.push(item.href);
                  }}
                  className="tactile-pill px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md sm:rounded-lg text-[#15182D] hover:text-[#E31E2B] font-semibold text-[10px] sm:text-[11px] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
