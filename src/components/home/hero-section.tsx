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
  FileCheck2,
  Compass,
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
    image: "/images/hero/hero_campus_quad.jpg",
    alt: "University Campus Main Quad at Sunrise",
    line1: "Find Your Right College.",
    line2: "Plan Your Future.",
    sub: "Find top colleges, compare courses, and get 1-on-1 admission guidance across India.",
  },
  {
    image: "/images/hero/hero_campus_amphitheatre.jpg",
    alt: "Modern College Campus Courtyard and Amphitheatre",
    line1: "Explore Courses & Fees.",
    line2: "Compare With Ease.",
    sub: "Explore verified fees, NIRF rankings, and placement records before you decide.",
  },
  {
    image: "/images/hero/hero_campus_twilight.jpg",
    alt: "University Academic Complex at Twilight",
    line1: "Search Colleges & Exams.",
    line2: "All in One Place.",
    sub: "Connect with senior academic advisors for personalised college shortlisting.",
  },
  {
    image: "/images/hero/campus_golden_hour.webp",
    alt: "Golden Hour University Campus",
    line1: "Compare Real Fees.",
    line2: "Choose Your College.",
    sub: "Verified campus insights, entrance cutoffs, and placement reports across India.",
  },
  {
    image: "/images/hero/campus_courtyard.webp",
    alt: "University Library Courtyard",
    line1: "Plan Your Courses.",
    line2: "Build Your Future.",
    sub: "From shortlisting to admission — personalised guidance at every step.",
  },
  {
    image: "/images/faf08343-50a2-4621-99c8-dfd9900004ef.png",
    alt: "Modern University Campus Building",
    line1: "One Vision. Endless Opportunities.",
    line2: "Plan Your Future.",
    sub: "Career Guidance, Admission Support, University Shortlisting & Application Assistance.",
    imageClassName: "object-cover object-[70%_25%] md:scale-[1.12] md:-translate-x-[4%]",
  },
];

const HIGHLIGHT_WORDS = new Set([
  "college",
  "colleges",
  "future",
  "courses",
  "fees",
  "exams",
]);

function renderHighlightedHeadline(text: string) {
  const tokens = text.split(/(\b[A-Za-z]+\b)/g);
  return tokens.map((token, idx) => {
    if (HIGHLIGHT_WORDS.has(token.toLowerCase())) {
      const gradId = `hero-stroke-${idx}`;
      return (
        <span key={idx} className="relative inline-block text-amber-300 pb-1.5">
          {token}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 22"
            preserveAspectRatio="none"
            className="absolute -left-[3%] -bottom-0.5 sm:-bottom-1 w-[106%] h-3.5 sm:h-4 pointer-events-none drop-shadow-[0_3px_8px_rgba(255,77,88,0.55)]"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF3B4E" />
                <stop offset="50%" stopColor="#FF6B4A" />
                <stop offset="100%" stopColor="#FDE047" />
              </linearGradient>
            </defs>
            {/* Bold sweeping brush swoosh */}
            <path
              d="M4 15.5 C 58 3.5, 152 2.5, 216 11.5 C 154 7.5, 62 9.5, 5 18.5 Z"
              fill={`url(#${gradId})`}
            />
            {/* Crisp secondary highlight stroke */}
            <path
              d="M24 19.5 C 82 14.5, 148 13.8, 198 16.5"
              fill="none"
              stroke="#FEF08A"
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export function HeroSection() {
  const router = useRouter();
  const { openModal } = useCounselingModal();

  const [slideIndex, setSlideIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [activeTab] = useState<"colleges" | "courses" | "exams">("colleges");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation] = useState("All India");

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

  // Smooth typewriter effect + synchronized background rotation
  useEffect(() => {
    const active = HERO_SLIDES[slideIndex];
    const fullText = `${active.line1} ${active.line2}`;
    let charIndex = 0;
    setTypedText("");

    const typeInterval = setInterval(() => {
      charIndex += 1;
      setTypedText(fullText.slice(0, charIndex));
      if (charIndex >= fullText.length) {
        clearInterval(typeInterval);
      }
    }, 45);

    const slideTimer = setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8500);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(slideTimer);
    };
  }, [slideIndex]);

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
      {/* 1. SMOOTH 3-SLIDE UNIVERSITY CAMPUS BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === slideIndex;
          return (
            <div
              key={slide.image}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1500ms] ease-in-out",
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0"
              )}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                quality={65}
                sizes="100vw"
                className={cn(
                  "object-cover object-center",
                  "imageClassName" in slide && slide.imageClassName
                )}
              />
            </div>
          );
        })}
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-slate-950/80 via-slate-950/15 to-slate-950/80" />
      </div>

      {/* 2. CENTERED HERO CONTENT LAYER */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6 relative min-w-0">
          {/* Typewriter Headline (fixed height prevents search box from shifting) */}
          <div className="relative z-10 h-[108px] sm:h-[136px] lg:h-[148px] flex items-center justify-center overflow-hidden">
            <h1 className="font-display text-[26px] sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.2] tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              {renderHighlightedHeadline(typedText)}
              <span className="inline-block w-[3px] h-[0.9em] bg-[#FF4D58] ml-1 align-middle animate-pulse" />
            </h1>
          </div>

          {/* Single Clean Search Box */}
          <div
            ref={containerRef}
            className="relative bg-white rounded-full p-1.5 max-w-2xl mx-auto text-left border border-gray-200/80 shadow-2xl z-30 min-w-0"
          >
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-2 bg-white rounded-full"
            >
              {/* Search text input */}
              <div className="relative flex-1 min-w-0 flex items-center">
                <Search className="w-4 h-4 text-[#687086] absolute left-3.5 pointer-events-none" />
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
                  aria-label="Search colleges, courses or entrance exams"
                  placeholder="Search colleges, courses or entrance exams..."
                  className="w-full pl-11 pr-8 py-2.5 sm:py-3 text-xs sm:text-sm bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-[#15182D] placeholder:text-[#687086] font-medium"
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

              {/* Navy Search Button */}
              <button
                type="submit"
                className="bg-[#0F2A44] hover:bg-[#1a3a5c] transition-colors text-white py-2.5 px-5 sm:px-6 rounded-full flex items-center justify-center gap-1.5 shrink-0 font-semibold text-xs sm:text-sm whitespace-nowrap cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Search</span>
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
                          Request Counselling
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 1. COLLEGES SECTION */}
                  {suggestions && suggestions.colleges.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                        <Landmark className="w-3 h-3 text-[#0F2A44]" />
                        <span>Colleges ({suggestions.colleges.length})</span>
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
                                "w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-3 transition-colors",
                                isSelected ? "bg-[#0F2A44]/5 border-[#0F2A44]/15" : "border-transparent hover:bg-gray-50"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0F2A44]/5 border border-[#0F2A44]/10 flex items-center justify-center shrink-0 overflow-hidden text-[#0F2A44]">
                                  {col.logoUrl ? (
                                    <Image
                                      src={col.logoUrl}
                                      alt={col.title}
                                      width={32}
                                      height={32}
                                      className="object-contain w-full h-full p-0.5"
                                    />
                                  ) : (
                                    <Building2 className="w-4 h-4 text-[#0F2A44]" />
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
                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                        <GraduationCap className="w-3 h-3 text-[#0F2A44]" />
                        <span>Courses ({suggestions.courses.length})</span>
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
                                "w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-3 transition-colors",
                                isSelected ? "bg-[#0F2A44]/5 border-[#0F2A44]/15" : "border-transparent hover:bg-gray-50"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0F2A44]/5 border border-[#0F2A44]/10 flex items-center justify-center shrink-0 text-[#0F2A44]">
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
                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                        <FileText className="w-3 h-3 text-[#0F2A44]" />
                        <span>Entrance Exams ({suggestions.exams.length})</span>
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
                                "w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-3 transition-colors",
                                isSelected ? "bg-[#0F2A44]/5 border-[#0F2A44]/15" : "border-transparent hover:bg-gray-50"
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0F2A44]/5 border border-[#0F2A44]/10 flex items-center justify-center shrink-0 text-[#0F2A44] font-bold text-[11px]">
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
                    className="text-xs font-semibold text-[#0F2A44] hover:underline flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View all results</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reserved space for Four Services strip on the 6th student slide (no layout shift) */}
        <div className="min-h-[112px] sm:min-h-[72px] mt-6 flex items-center justify-center">
          {HERO_SLIDES[slideIndex]?.image === "/images/faf08343-50a2-4621-99c8-dfd9900004ef.png" && (
            <div className="w-full max-w-4xl rounded-2xl bg-slate-950/55 border border-white/20 backdrop-blur-md p-2 sm:p-2.5 shadow-2xl animate-fade-in">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-0 lg:divide-x divide-white/15">
                {[
                  { num: "01", title: "Career Guidance", icon: Compass },
                  { num: "02", title: "Admission Support", icon: ShieldCheck },
                  { num: "03", title: "University Shortlisting", icon: Building2 },
                  { num: "04", title: "Application Assistance", icon: FileCheck2 },
                ].map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.num}
                      className="flex items-center gap-2.5 px-3 py-2 sm:py-2.5 rounded-xl lg:rounded-none"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-300/15 border border-amber-300/35 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-amber-300" />
                      </div>
                      <div className="min-w-0 text-left">
                        <span className="block text-[9.5px] font-extrabold tracking-widest text-amber-300/90 leading-none mb-0.5">
                          {service.num}
                        </span>
                        <span className="block text-[11.5px] sm:text-xs font-bold text-white leading-tight truncate">
                          {service.title}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Subtle Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-4 sm:mt-6">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                idx === slideIndex
                  ? "w-7 bg-amber-300"
                  : "w-1.5 bg-white/45 hover:bg-white/75"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
