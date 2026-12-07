"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { useCounselingModal } from "@/components/forms/counseling-modal-context";
import { NavUserProfile } from "@/components/layout/nav-user-profile";
import {
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  User,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

function TopNavBarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const { openModal } = useCounselingModal();

  const isMbaActive = pathname === "/mba" || pathname === "/mba-pgdm";
  const isHomeActive = pathname === "/";
  const isCollegesActive = pathname.startsWith("/colleges");
  const isCoursesActive = pathname.startsWith("/courses");
  const isMentorDeskActive = pathname === "/mentor-desk" || pathname.startsWith("/mentor-desk/");
  const isAboutActive = pathname === "/about" || pathname.startsWith("/about/");

  // Reset navigation indicator whenever route or query params change
  useEffect(() => {
    setIsNavigating(false);
  }, [pathname, searchParams]);

  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    const currentFullUrl = searchParams.toString()
      ? `${pathname}?${searchParams.toString()}`
      : pathname;
    if (currentFullUrl !== href) {
      setIsNavigating(true);
      const timer = setTimeout(() => setIsNavigating(false), 700);
      return () => clearTimeout(timer);
    }
  };

  /**
   * Evaluates if a dropdown sub-item is active taking both pathname
   * and query parameters into account.
   */
  const isSubItemActive = (subHref: string): boolean => {
    if (!pathname) return false;

    // Direct hash links — never show active checkmark since multiple items
    // can point to the same section anchor (e.g. /#exams, /#journey).
    if (subHref.startsWith("/#")) {
      return false;
    }

    // Pure path without query string
    if (!subHref.includes("?")) {
      if (subHref === "/colleges") {
        const currentType = searchParams.get("type") || searchParams.get("category");
        return pathname === "/colleges" && !currentType;
      }
      if (subHref === "/courses") {
        const currentCategory = searchParams.get("category") || searchParams.get("stream");
        return pathname === "/courses" && !currentCategory;
      }
      return pathname === subHref;
    }

    // Subitem has query parameters
    const [subPath, subQueryString] = subHref.split("?");
    if (pathname !== subPath) return false;

    const subParams = new URLSearchParams(subQueryString);
    let allMatch = true;

    subParams.forEach((expectedValue, paramKey) => {
      const currentVal = searchParams.get(paramKey);
      if (!currentVal) {
        allMatch = false;
        return;
      }

      const decodedExpected = decodeURIComponent(expectedValue).toLowerCase().trim();
      const decodedCurrent = decodeURIComponent(currentVal).toLowerCase().trim();

      const matched =
        decodedCurrent === decodedExpected ||
        decodedCurrent.includes(decodedExpected) ||
        decodedExpected.includes(decodedCurrent);

      if (!matched) {
        allMatch = false;
      }
    });

    return allMatch;
  };

  const navItems = [
    { name: "Home", href: "/", active: isHomeActive },
    {
      name: "Colleges",
      href: "/colleges",
      active: isCollegesActive,
      hasDropdown: true,
      subItems: [
        { label: "All Colleges & Universities", href: "/colleges" },
        { label: "Engineering & Technology", href: "/colleges?type=Engineering" },
        { label: "Medical & Healthcare", href: "/colleges?type=Medical" },
        { label: "Management & Business", href: "/colleges?type=Management" },
        { label: "Law & Legal Studies", href: "/colleges?type=Law" },
        { label: "Arts, Science & Commerce", href: "/colleges?type=Arts+%26+Science" },
      ],
    },
    {
      name: "Courses",
      href: "/courses",
      active: isCoursesActive,
      hasDropdown: true,
      subItems: [
        { label: "Explore All Programs", href: "/courses" },
        { label: "Engineering (B.Tech / M.Tech)", href: "/courses?category=Engineering" },
        { label: "Medical & Allied Health (MBBS / BDS)", href: "/courses?category=Medical+%26+Allied+Health" },
        { label: "Management & Business (BBA / MBA)", href: "/courses?category=Management" },
        { label: "Computer Applications (BCA / MCA)", href: "/courses?category=Computer+Applications+%26+IT" },
        { label: "Design, Media & Architecture", href: "/courses?category=Design+%26+Architecture" },
      ],
    },
    {
      name: "MBA | PGDM",
      href: "/mba",
      active: isMbaActive,
      badge: "2027",
      special: true,
    },
    {
      name: "Exams",
      href: "/exams",
      active: pathname === "/exams" || pathname.startsWith("/exams/"),
      hasDropdown: true,
      subItems: [
        { label: "All Entrance Exams", href: "/exams" },
        { label: "JEE Main 2027", href: "/exams/jee-main" },
        { label: "CAT 2025 / 2027", href: "/exams/cat" },
        { label: "NEET UG 2027", href: "/exams/neet-ug" },
        { label: "BITSAT 2027", href: "/exams/bitsat" },
        { label: "OJEE 2027", href: "/exams/ojee" },
        { label: "CLAT 2027", href: "/exams/clat" },
      ],
    },
    {
      name: "Mentor Desk",
      href: "/mentor-desk",
      active: isMentorDeskActive,
    },
    {
      name: "Blogs",
      href: "/blogs",
      active: pathname === "/blogs" || pathname.startsWith("/blogs/"),
    },
    {
      name: "About Us",
      href: "/about",
      active: isAboutActive,
    },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-200",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E7E9F0] py-2"
          : "bg-white/90 backdrop-blur-sm border-b border-white/50 py-3"
      )}
    >
      {/* Route & Query Parameter Transition Indicator */}
      {isNavigating && (
        <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#E31E2B] animate-pulse z-50" />
      )}

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Logo className="shrink-0" />

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5 min-w-0">
          {navItems.map((item) => (
            <div key={item.name} className="relative group py-1 shrink-0">
              <Link
                href={item.href}
                prefetch={true}
                onClick={() => handleLinkClick(item.href)}
                className={cn(
                  "inline-flex items-center gap-1 text-[12.5px] xl:text-[13.5px] font-semibold tracking-tight transition-colors py-1 relative whitespace-nowrap shrink-0",
                  item.active
                    ? "text-[#E31E2B] font-bold"
                    : "text-[#15182D] group-hover:text-[#E31E2B] hover:text-[#E31E2B]"
                )}
              >
                {item.special ? (
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all text-[12.5px]",
                      item.active
                        ? "bg-[#E31E2B] text-white border-[#E31E2B] shadow-xs"
                        : "bg-[#FFF5F5] hover:bg-red-50 text-[#15182D] border-red-200/80 hover:border-[#E31E2B]/50"
                    )}
                  >
                    <span className="font-bold tracking-tight">MBA</span>
                    <span
                      className={cn(
                        "font-light text-xs",
                        item.active ? "text-white/65" : "text-red-300"
                      )}
                    >
                      |
                    </span>
                    <span
                      className={cn(
                        "font-extrabold tracking-tight",
                        item.active ? "text-white" : "text-[#E31E2B]"
                      )}
                    >
                      PGDM
                    </span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider leading-none",
                        item.active ? "bg-white text-[#E31E2B]" : "bg-[#E31E2B] text-white"
                      )}
                    >
                      {item.badge || "2027"}
                    </span>
                  </span>
                ) : (
                  <span>{item.name}</span>
                )}

                {!item.special && item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-[#E31E2B] text-white uppercase tracking-wider shadow-xs">
                    {item.badge}
                  </span>
                )}

                {item.hasDropdown && (
                  <ChevronDown className="w-3.5 h-3.5 text-[#687086] group-hover:text-[#E31E2B] group-hover:rotate-180 transition-transform duration-150 mt-0.5" />
                )}

                {item.active && !item.special && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E31E2B] rounded-full" />
                )}
              </Link>

              {/* Submenu Dropdown - 100% Solid Opaque White Background (NO glass, NO translucency, NO text bleed-through) */}
              {item.hasDropdown && (
                <div
                  className={cn(
                    "absolute top-full left-0 w-72 pt-1.5 z-50 transition-all duration-100 ease-out",
                    "invisible opacity-0 pointer-events-none -translate-y-1",
                    "group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0"
                  )}
                >
                  <div className="bg-white rounded-2xl border border-gray-200 p-2 space-y-0.5 shadow-2xl">
                    {item.subItems?.map((sub: any) => {
                      const active = isSubItemActive(sub.href);
                      return (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          prefetch={true}
                          onClick={() => handleLinkClick(sub.href)}
                          className={cn(
                            "group/sub relative flex items-center justify-between px-3.5 py-2.5 text-xs rounded-xl transition-all duration-100",
                            active
                              ? "text-[#E31E2B] bg-red-50 font-bold border-l-[3px] border-[#E31E2B]"
                              : "text-[#15182D] font-semibold hover:text-[#E31E2B] hover:bg-gray-50"
                          )}
                        >
                          <span className="truncate pr-2">{sub.label}</span>
                          {active ? (
                            <span className="shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-[#E31E2B] text-white shadow-xs">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                          ) : (
                            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-transparent group-hover/sub:bg-red-400 transition-colors" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Actions with Tactile Styling */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {/* Student Profile / Login State */}
          <NavUserProfile />

          {/* Apply Now CTA with Tactile Red Pill */}
          <button
            onClick={() => openModal("Apply Now")}
            className="tactile-btn-red inline-flex items-center gap-1.5 text-white px-5 py-2 rounded-full text-xs font-bold transition-all"
          >
            <span>Apply Now</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => openModal("Apply Now")}
            className="tactile-btn-red text-white px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 sm:hidden"
          >
            <span>Apply</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[#15182D] hover:bg-gray-100 rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E7E9F0] px-6 py-6 shadow-2xl space-y-4 animate-in fade-in duration-100 max-h-[85vh] overflow-y-auto">
          {/* Featured Mobile MBA Shortcut - Clean, no wires, no sparks */}
          <Link
            href="/mba"
            prefetch={true}
            onClick={() => {
              setIsMobileMenuOpen(false);
              handleLinkClick("/mba");
            }}
            className={cn(
              "block p-3.5 rounded-2xl border transition-all duration-200",
              isMbaActive
                ? "bg-red-50 border-[#E31E2B]"
                : "bg-gray-50 border-gray-200 hover:border-[#E31E2B]"
            )}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-[#15182D]">
                Looking for MBA | <span className="text-[#E31E2B] font-extrabold">PGDM</span>?
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#E31E2B] text-white text-[9px] font-extrabold uppercase tracking-wider">
                2027
              </span>
            </div>
            <p className="text-[11px] text-[#475569] font-medium leading-tight">
              Direct merit counselling, premier B-School cutoffs &amp; seat allocation.
            </p>
          </Link>

          <nav className="flex flex-col divide-y divide-gray-100">
            {navItems.map((item) => {
              const isSectionOpen = openMobileSection === item.name;
              return (
                <div key={item.name} className="py-1">
                  {item.hasDropdown ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={item.href}
                          prefetch={true}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            handleLinkClick(item.href);
                          }}
                          className={cn(
                            "flex-1 py-2 text-sm font-semibold transition-colors",
                            item.active
                              ? "text-[#E31E2B] font-bold"
                              : "text-[#15182D] hover:text-[#E31E2B]"
                          )}
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileSection(isSectionOpen ? null : item.name)
                          }
                          aria-expanded={isSectionOpen}
                          aria-label={`Toggle ${item.name} menu`}
                          className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                            isSectionOpen
                              ? "bg-red-50 text-[#E31E2B]"
                              : "bg-[#F7F8FC] text-[#687086]"
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform duration-200",
                              isSectionOpen && "rotate-180"
                            )}
                          />
                        </button>
                      </div>
                      {isSectionOpen && (
                        <div className="pl-3 pb-2 pt-1 space-y-1 bg-[#F7F8FC] rounded-xl px-2 mb-1">
                          {item.subItems?.map((sub) => {
                            const active = isSubItemActive(sub.href);
                            return (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                prefetch={true}
                                onClick={() => {
                                  setIsMobileMenuOpen(false);
                                  handleLinkClick(sub.href);
                                }}
                                className={cn(
                                  "flex items-center justify-between py-2 px-2.5 rounded-lg text-xs transition-colors",
                                  active
                                    ? "text-[#E31E2B] font-bold bg-white shadow-2xs"
                                    : "text-[#475569] hover:text-[#E31E2B] hover:bg-white"
                                )}
                              >
                                <span>{sub.label}</span>
                                {active && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#E31E2B]" />
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      prefetch={true}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleLinkClick(item.href);
                      }}
                      className={cn(
                        "block py-2 text-sm font-semibold transition-colors",
                        item.active
                          ? "text-[#E31E2B] font-bold"
                          : "text-[#15182D] hover:text-[#E31E2B]"
                      )}
                    >
                      {item.special ? (
                        <span className="flex items-center">
                          <span>MBA</span>
                          <span className="text-gray-300 font-light mx-1">|</span>
                          <span className="font-extrabold text-[#E31E2B]">PGDM</span>
                          <span className="ml-2 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-[#E31E2B] text-white uppercase tracking-wider">
                            2027
                          </span>
                        </span>
                      ) : (
                        item.name
                      )}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="pt-2 grid grid-cols-2 gap-2.5">
            <Link
              href="/login"
              prefetch={true}
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleLinkClick("/login");
              }}
              className="tactile-btn-white w-full py-2.5 rounded-xl text-xs font-bold text-[#15182D] flex items-center justify-center gap-1.5"
            >
              <User className="w-4 h-4 text-[#E31E2B]" />
              <span>Login</span>
            </Link>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openModal("Apply Now");
              }}
              className="tactile-btn-red w-full py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <span>Get Guidance</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function TopNavBarSkeleton() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E7E9F0] py-3">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Logo className="shrink-0" />
        <div className="hidden lg:flex items-center gap-6">
          <div className="h-4 w-12 bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-16 bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-16 bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
          <div className="h-4 w-12 bg-gray-100 rounded animate-pulse" />
        </div>
        <div className="h-8 w-24 bg-red-100 rounded-full animate-pulse" />
      </div>
    </header>
  );
}

export function TopNavBar() {
  return (
    <Suspense fallback={<TopNavBarSkeleton />}>
      <TopNavBarContent />
    </Suspense>
  );
}
