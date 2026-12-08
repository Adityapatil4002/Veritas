import { useState, useRef } from "react";
import { useInterview } from "../hooks/useInterview";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Home = () => {
  const { loading, generateReport } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const resumeInputRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();

  const isDashboard = location.pathname === "/";

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current?.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });

    if (data?._id) {
      navigate(`/interview/${data._id}`);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      resumeInputRef.current.files = e.dataTransfer.files;
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleRemoveFile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFileName("");
    if (resumeInputRef.current) resumeInputRef.current.value = "";
  };

  const navItemClass = (active) =>
    `flex flex-col items-center gap-1 transition-colors ${
      active ? "text-amber-600" : "text-zinc-500 hover:text-zinc-300"
    }`;

  if (loading) {
    return (
      <main className="flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#18181b] px-6 text-center font-sans text-[#f4f4f5]">
        <div className="relative mb-8 h-12 w-12">
          <div className="absolute inset-0 rounded-full border border-zinc-700" />
          <div className="absolute inset-0 animate-spin rounded-full border border-amber-600 border-t-transparent" />
        </div>
        <h1 className="mb-3 font-display text-xl font-medium tracking-wide sm:text-2xl">
          Initializing Algorithms
        </h1>
        <p className="text-sm font-light tracking-wide text-zinc-500">
          Calibrating assets against market demands...
        </p>
      </main>
    );
  }

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[#18181b] font-sans text-[#f4f4f5] selection:bg-amber-600/30 lg:h-screen">
      {/* ==================== TOP NAVBAR ==================== */}
      <nav className="z-50 flex h-16 shrink-0 items-center justify-between border-b border-zinc-800 bg-[#18181b]/90 px-5 backdrop-blur-md sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-80 sm:gap-4"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-amber-600 font-display text-sm font-semibold tracking-wider text-white">
            V
          </div>
          <span className="font-display text-lg font-medium tracking-wide">
            Veritas
          </span>
        </Link>

        <div className="hidden items-center gap-10 text-sm font-light md:flex">
          <Link
            to="/"
            className={
              isDashboard
                ? "font-medium text-zinc-100"
                : "text-zinc-400 transition-colors hover:text-zinc-200"
            }
          >
            Dashboard
          </Link>
          <Link
            to="/history"
            className={
              location.pathname.startsWith("/history")
                ? "font-medium text-zinc-100"
                : "text-zinc-400 transition-colors hover:text-zinc-200"
            }
          >
            History
          </Link>
        </div>

        <Link
          to="/profile"
          aria-label="Profile"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition-all hover:border-zinc-500 hover:text-zinc-100"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4 w-4"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </Link>
      </nav>

      {/* ==================== MAIN ==================== */}
      <main className="mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col gap-6 overflow-y-auto p-5 sm:p-6 lg:gap-8 lg:overflow-hidden lg:p-8">
        {/* Header */}
        <header className="flex shrink-0 flex-col items-start">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#1c1c1f] px-2.5 py-1 text-[10px] font-medium tracking-widest text-amber-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
            AI INTELLIGENCE
          </div>
          <h1 className="mb-2 font-display text-3xl font-medium tracking-tight text-zinc-100 sm:text-4xl">
            Define Your{" "}
            <span className="font-light italic text-zinc-500">Target</span>
          </h1>
          <p className="max-w-sm text-sm font-light leading-relaxed text-zinc-400">
            Initialize strategic preparation algorithms.
          </p>
        </header>

        {/* Grid: stacked on mobile, two columns on lg+ */}
        <div className="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row">
          {/* COLUMN 1: Target Role */}
          <div className="flex w-full flex-col lg:min-h-0 lg:w-3/5">
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-sm sm:p-6 lg:min-h-0 lg:flex-1">
              <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-medium text-zinc-100">
                    Target Role
                  </h2>
                  <p className="mt-0.5 text-xs font-light text-zinc-500">
                    Paste job requirements.
                  </p>
                </div>
                <span className="shrink-0 rounded border border-zinc-800 px-2 py-1 text-[10px] font-medium tracking-widest text-zinc-600">
                  REQ
                </span>
              </div>

              <div className="relative flex h-72 flex-col lg:h-auto lg:min-h-0 lg:flex-1">
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here..."
                  className="w-full flex-1 resize-none rounded-lg border border-zinc-800 bg-[#18181b] p-4 text-base font-light leading-relaxed text-zinc-200 outline-none transition-all focus:border-amber-600 focus:ring-1 focus:ring-amber-600/20 lg:p-5 lg:text-sm [&::-webkit-scrollbar]:hidden"
                />
                <div className="absolute bottom-3 right-3 rounded bg-[#18181b] px-2 py-1 text-[10px] font-light text-zinc-600">
                  {jobDescription.length} chars
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Background, Resume, Action */}
          <div className="flex w-full flex-col gap-6 lg:min-h-0 lg:w-2/5">
            {/* Background */}
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-sm sm:p-6 lg:min-h-0 lg:flex-1">
              <div className="mb-4 shrink-0">
                <h2 className="font-display text-lg font-medium text-zinc-100">
                  Background
                </h2>
                <p className="mt-0.5 text-xs font-light text-zinc-500">
                  Briefly describe your expertise.
                </p>
              </div>
              <textarea
                value={selfDescription}
                onChange={(e) => setSelfDescription(e.target.value)}
                placeholder="Relevant experience and goals..."
                className="h-36 w-full resize-none rounded-lg border border-zinc-800 bg-[#18181b] p-4 text-base font-light leading-relaxed text-zinc-200 outline-none transition-all focus:border-amber-600 focus:ring-1 focus:ring-amber-600/20 lg:h-auto lg:flex-1 lg:text-sm [&::-webkit-scrollbar]:hidden"
              />
            </div>

            {/* Baseline Data / Resume */}
            <div className="flex flex-col rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-sm sm:p-6 lg:min-h-0 lg:flex-1">
              <div className="mb-4 shrink-0">
                <h2 className="font-display text-lg font-medium text-zinc-100">
                  Baseline Data
                </h2>
                <p className="mt-0.5 text-xs font-light text-zinc-500">
                  Upload curriculum vitae.
                </p>
              </div>

              <label
                className={`flex h-40 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border p-4 transition-all lg:h-auto lg:min-h-0 lg:flex-1 ${
                  dragActive
                    ? "border-amber-600 bg-amber-600/5"
                    : fileName
                      ? "border-zinc-600 bg-[#18181b]"
                      : "border-dashed border-zinc-800 hover:border-zinc-600 hover:bg-[#18181b]"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {!fileName ? (
                  <div className="flex flex-col items-center justify-center text-center">
                    <svg
                      className="mb-3 h-6 w-6 text-zinc-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    <p className="text-xs font-light text-zinc-400">
                      Drag & drop or{" "}
                      <span className="font-medium text-amber-600">browse</span>
                    </p>
                  </div>
                ) : (
                  <div className="flex w-full items-center justify-between gap-3 rounded-md border border-zinc-700 bg-[#1c1c1f] p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <svg
                        className="h-4 w-4 shrink-0 text-amber-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      <span className="truncate text-xs font-light text-zinc-200">
                        {fileName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      aria-label="Remove file"
                      className="shrink-0 p-1 text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                )}
                <input
                  ref={resumeInputRef}
                  type="file"
                  hidden
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            {/* Submit */}
            <button
              onClick={handleGenerateReport}
              type="button"
              className="flex w-full shrink-0 items-center justify-center gap-3 rounded-[4px] bg-zinc-100 py-4 text-sm font-medium tracking-wide text-zinc-900 transition-colors hover:bg-white active:scale-[0.99]"
            >
              Commence Simulation
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      {/* ==================== MOBILE BOTTOM NAV ==================== */}
      <nav className="z-50 shrink-0 border-t border-zinc-800 bg-[#18181b] px-6 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3">
          <Link to="/" className={navItemClass(isDashboard)}>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span className="text-[10px] font-medium tracking-wide">
              Dashboard
            </span>
          </Link>

          <Link
            to="/history"
            className={navItemClass(location.pathname.startsWith("/history"))}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className="text-[10px] font-medium tracking-wide">
              History
            </span>
          </Link>

          <Link
            to="/profile"
            className={navItemClass(location.pathname.startsWith("/profile"))}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="text-[10px] font-medium tracking-wide">
              Profile
            </span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Home;
