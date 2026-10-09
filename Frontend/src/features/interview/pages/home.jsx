import React, { useState, useRef } from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {
  const { loading, generateReport } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const resumeInputRef = useRef();
  const navigate = useNavigate();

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

  if (loading) {
    return (
      <main className="h-screen w-full bg-[#18181b] flex flex-col items-center justify-center text-[#f4f4f5] font-sans overflow-hidden">
        <div className="w-12 h-12 mb-8 relative">
          <div className="absolute inset-0 border-[0.5px] border-zinc-700 rounded-full"></div>
          <div className="absolute inset-0 border-[0.5px] border-amber-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h1 className="text-2xl font-display font-medium tracking-wide mb-3">
          Initializing Algorithms
        </h1>
        <p className="text-zinc-500 font-light tracking-wide text-sm">
          Calibrating assets against market demands...
        </p>
      </main>
    );
  }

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
          <span className="text-zinc-100 font-medium">Dashboard</span>
          <Link to="/history" className="hover:text-zinc-200 transition-colors">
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

      {/* --- MAIN DASHBOARD AREA --- */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto p-6 lg:p-8 flex flex-col gap-8 min-h-0 overflow-y-auto lg:overflow-hidden">
        {/* COMPACT HEADER */}
        <header className="shrink-0 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border-[0.5px] border-zinc-800 bg-[#1c1c1f] text-[10px] font-medium text-amber-500 tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            AI INTELLIGENCE
          </div>
          <h1 className="text-4xl font-display font-medium tracking-tight text-zinc-100 mb-2">
            Define Your{" "}
            <span className="text-zinc-500 italic font-light">Target</span>
          </h1>
          <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
            Initialize strategic preparation algorithms.
          </p>
        </header>

        {/* TWO COLUMN GRID */}
        <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
          {/* COLUMN 1: Job Description (60% width) */}
          <div className="w-full lg:w-3/5 flex flex-col min-h-0">
            <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col flex-1 min-h-[300px] lg:min-h-0">
              <div className="flex items-center justify-between mb-4 shrink-0">
                <div>
                  <h2 className="text-lg font-display font-medium text-zinc-100">
                    Target Role
                  </h2>
                  <p className="text-zinc-500 text-xs font-light mt-0.5">
                    Paste job requirements.
                  </p>
                </div>
                <span className="text-[10px] tracking-widest text-zinc-600 font-medium border-[0.5px] border-zinc-800 px-2 py-1 rounded">
                  REQ
                </span>
              </div>

              <div className="flex-1 relative flex flex-col min-h-0">
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here..."
                  className="flex-1 w-full bg-[#18181b] border-[0.5px] border-zinc-800 rounded-lg p-5 text-zinc-200 text-sm font-light leading-relaxed focus:border-amber-600 focus:ring-1 focus:ring-amber-600/20 transition-all outline-none resize-none [&::-webkit-scrollbar]:hidden"
                />
                <div className="absolute bottom-3 right-3 text-[10px] text-zinc-600 font-light bg-[#18181b] px-2 py-1 rounded">
                  {jobDescription.length} chars
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Context, Files & Action (40% width) */}
          <div className="w-full lg:w-2/5 flex flex-col gap-6 min-h-0">
            {/* Background / Self Description */}
            <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col flex-1 min-h-[150px] lg:min-h-0">
              <div className="mb-4 shrink-0">
                <h2 className="text-lg font-display font-medium text-zinc-100">
                  Background
                </h2>
                <p className="text-zinc-500 text-xs font-light mt-0.5">
                  Briefly describe your expertise.
                </p>
              </div>
              <textarea
                value={selfDescription}
                onChange={(e) => setSelfDescription(e.target.value)}
                placeholder="Relevant experience and goals..."
                className="flex-1 w-full bg-[#18181b] border-[0.5px] border-zinc-800 rounded-lg p-4 text-zinc-200 text-sm font-light leading-relaxed focus:border-amber-600 focus:ring-1 focus:ring-amber-600/20 transition-all outline-none resize-none [&::-webkit-scrollbar]:hidden"
              />
            </div>

            {/* Baseline Data / Resume Upload */}
            <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col flex-1 min-h-[150px] lg:min-h-0">
              <div className="mb-4 shrink-0">
                <h2 className="text-lg font-display font-medium text-zinc-100">
                  Baseline Data
                </h2>
                <p className="text-zinc-500 text-xs font-light mt-0.5">
                  Upload curriculum vitae.
                </p>
              </div>

              <label
                className={`flex-1 flex flex-col items-center justify-center border-[0.5px] rounded-lg p-4 cursor-pointer transition-all min-h-0 overflow-hidden ${
                  dragActive
                    ? "border-amber-600 bg-amber-600/5"
                    : fileName
                      ? "border-zinc-600 bg-[#18181b]"
                      : "border-zinc-800 border-dashed hover:border-zinc-600 hover:bg-[#18181b]"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {!fileName ? (
                  <div className="text-center flex flex-col items-center justify-center">
                    <svg
                      className="h-6 w-6 text-zinc-600 mb-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <p className="text-xs text-zinc-400 font-light">
                      Drag & drop or{" "}
                      <span className="text-amber-600 font-medium">browse</span>
                    </p>
                  </div>
                ) : (
                  <div className="w-full flex items-center justify-between bg-[#1c1c1f] border-[0.5px] border-zinc-700 p-3 rounded-md">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <svg
                        className="w-4 h-4 text-amber-600 flex-shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                      </svg>
                      <span className="text-xs text-zinc-200 truncate font-light">
                        {fileName}
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveFile}
                      className="text-zinc-500 hover:text-zinc-300 p-1"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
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

            {/* Submit Action */}
            <button
              onClick={handleGenerateReport}
              type="button"
              className="shrink-0 bg-zinc-100 hover:bg-white text-zinc-900 w-full py-4 rounded-[4px] font-medium tracking-wide transition-colors flex items-center justify-center gap-3 text-sm"
            >
              Commence Simulation
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </main>

      {/* --- MOBILE BOTTOM NAV --- */}
      <nav className="md:hidden border-t-[0.5px] border-zinc-800 bg-[#18181b] sticky bottom-0 flex justify-around p-4 z-50">
        <div className="flex flex-col items-center gap-1 text-amber-600">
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
        </div>
        <Link
          to="/history"
          className="flex flex-col items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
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
        </Link>
        <Link
          to="/profile"
          className="flex flex-col items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Home;
