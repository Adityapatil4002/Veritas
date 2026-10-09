import React, { useState, useEffect } from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate, useParams, Link } from "react-router-dom";

const NAV_ITEMS = [
  {
    id: "technical",
    label: "Technical Assessment",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "behavioral",
    label: "Culture Fit & Behavioral",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "roadmap",
    label: "Preparation Roadmap",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
];

// ── Question Card ────────────────────────────────────────────────────────────
const QuestionCard = ({ item, index2Digit }) => {
  const [open, setOpen] = useState(false);
  const tag = item.tag || item.category || item.topic || "QUESTION";

  return (
    <div
      className={`bg-[#1c1c1f] border-[0.5px] rounded-xl overflow-hidden transition-colors duration-300 ${open ? "border-amber-600/50" : "border-zinc-800 hover:border-zinc-600"}`}
    >
      <button
        className="w-full text-left p-6 flex flex-col gap-4 focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-3 text-[10px] tracking-widest font-medium uppercase">
            <span className="text-amber-500">Q{index2Digit}</span>
            <span className="text-zinc-700">•</span>
            <span className="text-zinc-500">{tag}</span>
          </div>
          <div
            className={`text-zinc-500 transition-transform duration-300 ${open ? "rotate-180 text-amber-500" : ""}`}
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
        <h3
          className={`text-lg font-display transition-colors ${open ? "text-zinc-100" : "text-zinc-300"}`}
        >
          {item.question}
        </h3>
      </button>

      {open && (
        <div className="px-6 pb-6 pt-2 border-t-[0.5px] border-zinc-800/50">
          <div className="flex flex-col gap-6 mt-4">
            <div>
              <div className="flex items-center gap-2 text-zinc-500 text-xs tracking-widest uppercase mb-2">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                Evaluator Intention
              </div>
              <p className="text-zinc-400 font-light text-sm leading-relaxed pl-5 border-l-[0.5px] border-zinc-800">
                {item.intention}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-amber-500 text-xs tracking-widest uppercase mb-2">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Model Answer Structure
              </div>
              <p className="text-zinc-300 font-light text-sm leading-relaxed pl-5 border-l-[0.5px] border-amber-900/30">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Roadmap Phase Card ───────────────────────────────────────────────────────
const RoadMapDay = ({ day, index, total }) => (
  <div className="relative flex gap-8 pb-12 last:pb-0">
    {/* Timeline Line */}
    {index !== total - 1 && (
      <div className="absolute left-6 top-14 bottom-0 w-[1px] bg-zinc-800"></div>
    )}

    {/* Day Indicator */}
    <div className="shrink-0 flex flex-col items-center">
      <div className="w-12 h-12 rounded-full border-[0.5px] border-zinc-700 bg-[#18181b] flex flex-col items-center justify-center relative z-10 text-zinc-200">
        <span className="text-[8px] tracking-widest text-zinc-500 -mb-1">
          DAY
        </span>
        <span className="font-display font-medium">{day.day}</span>
      </div>
    </div>

    {/* Content Card */}
    <div className="flex-1 bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition-colors">
      <div className="inline-flex items-center gap-2 px-2 py-1 rounded border-[0.5px] border-zinc-800 bg-[#18181b] text-[10px] font-medium text-amber-500 tracking-widest mb-4">
        <span className="w-1 h-1 rounded-full bg-amber-500"></span>
        PHASE {index + 1} OF {total}
      </div>
      <h3 className="text-xl font-display font-medium text-zinc-100 mb-6">
        {day.focus}
      </h3>
      <ul className="space-y-4">
        {day.tasks.map((task, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-zinc-400 font-light text-sm leading-relaxed"
          >
            <svg
              className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {task}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// ── Main Component ───────────────────────────────────────────────────────────
const Interview = () => {
  const [activeNav, setActiveNav] = useState("technical");
  const { report, getReportById, loading, getResumePdf } = useInterview();
  const { interviewId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (interviewId) getReportById(interviewId);
  }, [interviewId]);

  if (loading || !report) {
    return (
      <main className="h-screen w-full bg-[#18181b] flex flex-col items-center justify-center text-[#f4f4f5] font-sans overflow-hidden">
        <div className="w-12 h-12 mb-8 relative">
          <div className="absolute inset-0 border-[0.5px] border-zinc-700 rounded-full"></div>
          <div className="absolute inset-0 border-[0.5px] border-amber-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h1 className="text-2xl font-display font-medium tracking-wide mb-3">
          Compiling Strategy Report
        </h1>
        <p className="text-zinc-500 font-light tracking-wide text-sm">
          Assembling insights and generation questions...
        </p>
      </main>
    );
  }

  const behavioralList =
    report.behaviouralQuestions || report.behavioralQuestions || [];
  const skillGaps = report.skillGaps || [];

  return (
    <div className="h-screen w-full bg-[#18181b] text-[#f4f4f5] font-sans flex flex-col selection:bg-amber-600/30 overflow-hidden">
      {/* --- TOP NAVBAR --- */}
      <nav className="h-16 shrink-0 border-b-[0.5px] border-zinc-800 px-6 lg:px-8 flex items-center justify-between bg-[#18181b]/90 backdrop-blur-md z-50">
        <Link
          to="/"
          className="flex items-center gap-4 hover:opacity-80 transition-opacity"
        >
          <div className="w-7 h-7 bg-amber-600 text-white rounded-[4px] flex items-center justify-center font-display font-semibold text-sm tracking-wider">
            V
          </div>
          <span className="font-display font-medium text-lg tracking-wide">
            Veritas
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10 text-sm font-light text-zinc-400">
          <Link to="/" className="hover:text-zinc-200 transition-colors">
            Dashboard
          </Link>
          <Link to="/history" className="text-zinc-100 font-medium">
            History
          </Link>
        </div>

        <Link
          to="/profile"
          className="w-8 h-8 rounded-full border-[0.5px] border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-4 h-4"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </Link>
      </nav>

      {/* --- DASHBOARD LAYOUT --- */}
      <div className="flex-1 flex overflow-hidden">
        {/* ── Left Sidebar (Navigation) ── */}
        <aside className="hidden lg:flex w-72 shrink-0 border-r-[0.5px] border-zinc-800 bg-[#18181b] flex-col">
          <div className="p-8 border-b-[0.5px] border-zinc-800">
            <h2 className="text-xs font-medium tracking-widest text-zinc-500 uppercase mb-1">
              Session Target
            </h2>
            <p
              className="text-zinc-200 font-display text-lg truncate"
              title={report.title || "Target Role"}
            >
              {report.title || "Target Role"}
            </p>
          </div>

          <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-light transition-all ${
                  activeNav === item.id
                    ? "bg-[#1c1c1f] text-amber-500 border-[0.5px] border-zinc-800"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-[#1c1c1f]/50 border-[0.5px] border-transparent"
                }`}
              >
                <span className="w-4 h-4">{item.icon}</span>
                {item.label}
              </button>
            ))}

            <div className="pt-6 mt-6 border-t-[0.5px] border-zinc-800">
              <button
                onClick={() => getResumePdf(report._id)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-light text-zinc-300 hover:bg-[#1c1c1f] border-[0.5px] border-transparent hover:border-zinc-800 transition-all"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 text-zinc-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  Source Resume
                </div>
                <span className="text-[9px] tracking-widest px-1.5 py-0.5 rounded border-[0.5px] border-zinc-700 text-zinc-500">
                  PDF
                </span>
              </button>
            </div>
          </nav>
        </aside>

        {/* ── Center Content ── */}
        <main className="flex-1 bg-[#18181b] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full">
          <div className="max-w-4xl mx-auto p-6 lg:p-12">
            {/* TECHNICAL */}
            {activeNav === "technical" && (
              <div className="animate-fade-in-up">
                <header className="mb-12">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border-[0.5px] border-zinc-800 bg-[#1c1c1f] text-[10px] font-medium text-amber-500 tracking-widest mb-4">
                    MODULE 01
                  </div>
                  <h1 className="text-4xl font-display font-medium tracking-tight text-zinc-100 mb-3">
                    Technical Sandbox
                  </h1>
                  <p className="text-zinc-400 font-light leading-relaxed max-w-xl">
                    High-probability technical scenarios based on current
                    industry standards and your specific role requirements.
                  </p>
                </header>
                <div className="space-y-4">
                  {report.technicalQuestions.map((q, i) => (
                    <QuestionCard
                      key={i}
                      item={q}
                      index2Digit={String(i + 1).padStart(2, "0")}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* BEHAVIORAL */}
            {activeNav === "behavioral" && (
              <div className="animate-fade-in-up">
                <header className="mb-12">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border-[0.5px] border-zinc-800 bg-[#1c1c1f] text-[10px] font-medium text-amber-500 tracking-widest mb-4">
                    MODULE 02
                  </div>
                  <h1 className="text-4xl font-display font-medium tracking-tight text-zinc-100 mb-3">
                    Culture Fit Analysis
                  </h1>
                  <p className="text-zinc-400 font-light leading-relaxed max-w-xl">
                    Analyze situational responses and soft-skill proficiency to
                    showcase leadership potential and team alignment.
                  </p>
                </header>
                <div className="space-y-4">
                  {behavioralList.map((q, i) => (
                    <QuestionCard
                      key={i}
                      item={q}
                      index2Digit={String(i + 1).padStart(2, "0")}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* ROADMAP */}
            {activeNav === "roadmap" && (
              <div className="animate-fade-in-up">
                <header className="mb-12">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border-[0.5px] border-zinc-800 bg-[#1c1c1f] text-[10px] font-medium text-amber-500 tracking-widest mb-4">
                    MODULE 03
                  </div>
                  <h1 className="text-4xl font-display font-medium tracking-tight text-zinc-100 mb-3">
                    Strategic Roadmap
                  </h1>
                  <p className="text-zinc-400 font-light leading-relaxed max-w-xl">
                    Your {report.preparationPlan.length}-day step-by-step guide
                    to systematic interview mastery.
                  </p>
                </header>
                <div className="pt-4">
                  {report.preparationPlan.map((day, i) => (
                    <RoadMapDay
                      key={day.day}
                      day={day}
                      index={i}
                      total={report.preparationPlan.length}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* ── Right Sidebar (Insights) ── */}
        <aside className="hidden xl:flex w-80 shrink-0 border-l-[0.5px] border-zinc-800 bg-[#18181b] flex-col overflow-y-auto">
          <div className="p-8">
            {/* Match Score */}
            <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 mb-8 flex flex-col items-center justify-center text-center">
              <h3 className="text-[10px] tracking-widest font-medium text-zinc-500 uppercase mb-6">
                Aggregate Match
              </h3>

              <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                <svg
                  className="absolute inset-0 w-full h-full transform -rotate-90"
                  viewBox="0 0 120 120"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    className="stroke-zinc-800"
                    strokeWidth="4"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    className="stroke-amber-500 transition-all duration-1000 ease-out"
                    strokeWidth="4"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 339.29, // 2 * pi * 54
                      strokeDashoffset:
                        339.29 - (339.29 * report.matchScore) / 100,
                    }}
                  />
                </svg>
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-display font-medium text-zinc-100">
                    {report.matchScore}
                    <span className="text-lg text-zinc-500">%</span>
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Calculated compatibility with the target role description.
              </p>
            </div>

            {/* Skill Gaps */}
            <div>
              <h3 className="text-[10px] tracking-widest font-medium text-zinc-500 uppercase mb-4 flex items-center gap-2">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                Identified Skill Gaps
              </h3>

              <div className="space-y-3 mb-8">
                {skillGaps.map((gap, i) => {
                  const isHigh = gap.severity.toLowerCase() === "high";
                  const isMedium = gap.severity.toLowerCase() === "medium";
                  return (
                    <div
                      key={i}
                      className={`p-4 rounded-lg border-[0.5px] bg-[#1c1c1f] ${isHigh ? "border-amber-900/50" : "border-zinc-800"}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-medium text-zinc-200">
                          {gap.skill}
                        </span>
                        <span
                          className={`text-[9px] tracking-widest uppercase px-1.5 py-0.5 rounded border-[0.5px] ${
                            isHigh
                              ? "text-amber-500 border-amber-500/30 bg-amber-500/10"
                              : isMedium
                                ? "text-zinc-300 border-zinc-600 bg-zinc-800"
                                : "text-zinc-500 border-zinc-800"
                          }`}
                        >
                          {gap.severity}
                        </span>
                      </div>
                      {gap.description && (
                        <p className="text-xs text-zinc-500 font-light leading-relaxed">
                          {gap.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pro Tip */}
              <div className="bg-[#1c1c1f] border-[0.5px] border-amber-900/30 p-4 rounded-xl flex items-start gap-3">
                <svg
                  className="w-4 h-4 text-amber-500 mt-0.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9.663 17h4.673M12 3v1M22 12h-1M4 12H3M18.364 5.636l-.707.707M6.343 17.657l-.707.707M18.364 18.364l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
                <p className="text-xs text-amber-500/80 font-light leading-relaxed">
                  <strong className="text-amber-500 font-medium">
                    Pro Tip:
                  </strong>{" "}
                  Focus on resolving HIGH severity gaps first to maximize
                  interview conversion probability.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* --- MOBILE NAV --- */}
      <nav className="lg:hidden border-t-[0.5px] border-zinc-800 bg-[#18181b] sticky bottom-0 flex justify-around p-3 z-50">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveNav(item.id)}
            className={`flex flex-col items-center gap-1.5 transition-colors ${activeNav === item.id ? "text-amber-500" : "text-zinc-500 hover:text-zinc-300"}`}
          >
            <span className="w-5 h-5">{item.icon}</span>
            <span className="text-[9px] font-medium tracking-widest uppercase">
              {item.label.split(" ")[0]}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Interview;
