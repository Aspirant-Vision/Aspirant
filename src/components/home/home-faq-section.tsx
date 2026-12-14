"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

const HOME_FAQS: FaqItem[] = [
  {
    question: "How can Aspirant Vision help me find the right college in India?",
    answer:
      "Aspirant Vision helps students look for colleges in India based on the course they want, the location they prefer, their budget, their academic background and their career plans. You can search for colleges, check the details and save the ones that fit your needs.",
  },
  {
    question: "Can I compare colleges before applying?",
    answer:
      "Yes, you can compare the colleges you have shortlisted. You can look at details like the courses offered, eligibility rules, fees, college rankings, placement records and other important information. This helps you make an informed choice.",
  },
  {
    question: "Does Aspirant Vision provide free admission counselling?",
    answer:
      "You can send an enquiry to get in touch with the admission guidance team. They can help you understand the course options, which colleges fit your profile and how the admission process works. Check the terms of counselling before you start to verify whether any advisory fees apply.",
  },
  {
    question: "How do I know which colleges I am eligible for?",
    answer:
      "Your eligibility depends on your marks, entrance exam scores or ranks, your category and the admission rules of each college. Aspirant Vision can help you find colleges that match the information you share.",
  },
  {
    question: "Which courses can I explore through Aspirant Vision?",
    answer:
      "You can explore courses in Engineering, Management, Medical, Law, Design, Commerce, Arts and Science, along with other recognised academic fields available on the platform.",
  },
  {
    question: "Can Aspirant Vision help me with entrance exam information?",
    answer:
      "Yes, you can find information about entrance exams like eligibility, exam dates, application deadlines and updates on admission. Always double-check the details on the official exam website.",
  },
  {
    question: "Does Aspirant Vision provide scholarship and education loan guidance?",
    answer:
      "Yes, the financial aid section on Aspirant Vision helps students look for scholarships, fee concessions and education loans. The availability and amount of help depend on the college or financial institution.",
  },
  {
    question: "Can I get help with admission to colleges?",
    answer:
      "You can reach out to the admission guidance team to learn about admission options, the rules of each college and what you need to qualify. The final decision depends on college policies, seat availability and your eligibility.",
  },
  {
    question: "Does Aspirant Vision help students understand placement opportunities?",
    answer:
      "Aspirant Vision gives access to placement data, including which companies recruit, job roles offered and career trends, when colleges share this information. It is important to check the official placement reports, as outcomes differ by college, course and student performance.",
  },
  {
    question: "How can I get college admission guidance?",
    answer:
      "You can fill out the enquiry or counselling form on the website with your course and location preferences. The admission guidance team will then contact you to discuss colleges that suit you and help you plan the steps.",
  },
];

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 bg-[#F7F8FC] border-t border-[#E7E9F0]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-10 gap-3 border-b border-[#E7E9F0] pb-4 sm:pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#E31E2B] text-xs font-bold uppercase tracking-wider mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#15182D] tracking-tight">
              Answers to Common Admission Questions
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-start lg:min-h-[440px]">
          {[HOME_FAQS.slice(0, 5), HOME_FAQS.slice(5, 10)].map((col, colIdx) => (
            <div key={colIdx} className="space-y-3 sm:space-y-4">
              {col.map((item, localIdx) => {
                const idx = colIdx * 5 + localIdx;
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={cn(
                      "rounded-2xl border transition-all duration-200 bg-white",
                      isOpen
                        ? "border-[#E31E2B]/50 shadow-md ring-1 ring-[#E31E2B]/10"
                        : "border-[#E7E9F0] hover:border-gray-300 hover:shadow-xs"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={cn(
                            "w-7 h-7 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 transition-colors",
                            isOpen
                              ? "bg-[#E31E2B] text-white"
                              : "bg-[#F7F8FC] text-[#E31E2B] border border-[#E7E9F0]"
                          )}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display font-bold text-xs sm:text-sm text-[#15182D] leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors",
                          isOpen
                            ? "bg-red-50 text-[#E31E2B]"
                            : "bg-[#F7F8FC] text-[#687086]"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-gray-100 text-xs sm:text-[13px] text-[#4B5563] leading-relaxed pl-14">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
