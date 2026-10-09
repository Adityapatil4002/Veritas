import React from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate, Link } from "react-router-dom";

const History = () => {
  const { loading, reports } = useInterview();
  const navigate = useNavigate();

  if (loading) {
    return (
      <main className="h-screen w-full bg-[#18181b] flex flex-col items-center justify-center text-[#f4f4f5] font-sans overflow-hidden">
        <div className="w-12 h-12 mb-8 relative">
          <div className="absolute inset-0 border-[0.5px] border-zinc-700 rounded-full"></div>
          <div className="absolute inset-0 border-[0.5px] border-amber-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h1 className="text-2xl font-display font-medium tracking-wide mb-3">
          Retrieving Archives
        </h1>
        <p className="text-zinc-500 font-light tracking-wide text-sm">
          Accessing historical session data...
        </p>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#18181b] text-[#f4f4f5] font-sans flex flex-col selection:bg-amber-600/30">
      {/* --- TOP NAVBAR --- */}
      <nav className="h-16 shrink-0 border-b-[0.5px] border-zinc-800 px-6 lg:px-8 flex items-center justify-between bg-[#18181b]/90 backdrop-blur-md sticky top-0 z-50">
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
          <span className="text-zinc-100 font-medium">History</span>
        </div>

        <button className="w-8 h-8 rounded-full border-[0.5px] border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all">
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
        </button>
      </nav>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto p-6 lg:p-10 flex flex-col">
        {/* HEADER */}
        <header className="mb-12 border-b-[0.5px] border-zinc-800 pb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border-[0.5px] border-zinc-800 bg-[#1c1c1f] text-[10px] font-medium text-zinc-400 tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
            SESSION ARCHIVES
          </div>
          <h1 className="text-4xl font-display font-medium tracking-tight text-zinc-100 mb-2">
            Historical{" "}
            <span className="text-zinc-500 italic font-light">Data</span>
          </h1>
          <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-lg">
            Review past analyses, AI-generated insights, and target role
            compatibility metrics from previous simulations.
          </p>
        </header>

        {/* REPORTS GRID */}
        {reports && reports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {reports.map((report) => (
              <div
                key={report._id}
                onClick={() => navigate(`/interview/${report._id}`)}
                className="group bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 cursor-pointer hover:border-zinc-500 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between h-48"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-8 h-8 rounded bg-[#18181b] border-[0.5px] border-zinc-800 flex items-center justify-center text-zinc-500 group-hover:text-amber-500 transition-colors">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </svg>
                    </div>
                    <span className="text-[10px] tracking-wider border-[0.5px] border-amber-600/30 text-amber-500 bg-amber-600/5 px-2 py-0.5 rounded">
                      {report.matchScore}% MATCH
                    </span>
                  </div>
                  <h4 className="text-zinc-200 text-base font-medium group-hover:text-white transition-colors line-clamp-2 leading-snug">
                    {report.title || "Untitled Position Assessment"}
                  </h4>
                </div>

                <div className="mt-4 pt-4 border-t-[0.5px] border-zinc-800/50 flex items-center justify-between">
                  <p className="text-zinc-500 text-xs font-light flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    {new Date(report.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <svg
                    className="w-4 h-4 text-zinc-600 group-hover:text-amber-500 transition-colors transform group-hover:translate-x-1 duration-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto py-20">
            <div className="w-16 h-16 mb-6 rounded-2xl bg-[#1c1c1f] border-[0.5px] border-zinc-800 flex items-center justify-center text-zinc-600">
              <svg
                className="w-8 h-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h3 className="text-xl font-display text-zinc-200 mb-2">
              No Archives Found
            </h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed mb-8">
              You haven't completed any target simulations yet. Head back to the
              dashboard to initialize your first analysis.
            </p>
            <Link
              to="/"
              className="bg-zinc-100 hover:bg-white text-zinc-900 px-6 py-3 rounded-[4px] font-medium tracking-wide transition-colors text-sm"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </main>

      {/* --- MOBILE BOTTOM NAV --- */}
      <nav className="md:hidden border-t-[0.5px] border-zinc-800 bg-[#18181b] sticky bottom-0 flex justify-around p-4 z-50">
        <Link
          to="/"
          className="flex flex-col items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          <span className="text-[10px] font-medium tracking-wide">
            Dashboard
          </span>
        </Link>
        <div className="flex flex-col items-center gap-1 text-amber-600">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span className="text-[10px] font-medium tracking-wide">History</span>
        </div>
      </nav>
    </div>
  );
};

export default History;
