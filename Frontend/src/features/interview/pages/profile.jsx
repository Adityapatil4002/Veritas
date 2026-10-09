import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser, useClerk } from "@clerk/clerk-react";
import { getUserStats } from "../services/interview.api";

const Profile = () => {
  const { isLoaded, user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  // Local state for fetched stats
  const [stats, setStats] = useState({
    totalSimulations: 0,
    avgMatchScore: 0,
    hoursAnalyzed: "0.0",
  });
  const [fetchingStats, setFetchingStats] = useState(true);

  // Local state for toggle switches
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(false);
  const [dataSharing, setDataSharing] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getUserStats();
        if (data.stats) {
          setStats(data.stats);
        }
      } catch (error) {
        console.error("Failed to fetch user stats", error);
      } finally {
        setFetchingStats(false);
      }
    };

    if (isLoaded && user) {
      fetchStats();
    }
  }, [isLoaded, user]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  if (!isLoaded) {
    return (
      <main className="h-screen w-full bg-[#18181b] flex items-center justify-center text-[#f4f4f5]">
        <div className="w-8 h-8 border-[0.5px] border-zinc-700 rounded-full border-t-amber-600 animate-spin"></div>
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
          <Link to="/history" className="hover:text-zinc-200 transition-colors">
            History
          </Link>
        </div>

        <div className="w-8 h-8 rounded-full border-[0.5px] border-amber-500/50 flex items-center justify-center text-amber-500 bg-amber-600/10 transition-all">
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
        </div>
      </nav>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto p-6 lg:p-10 flex flex-col">
        <header className="mb-10 border-b-[0.5px] border-zinc-800 pb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border-[0.5px] border-zinc-800 bg-[#1c1c1f] text-[10px] font-medium text-zinc-400 tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
            ACCOUNT SETTINGS
          </div>
          <h1 className="text-4xl font-display font-medium tracking-tight text-zinc-100 mb-2">
            User{" "}
            <span className="text-zinc-500 italic font-light">Profile</span>
          </h1>
          <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-lg">
            Manage your personal data, platform preferences, and review your
            overarching simulation metrics.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-8 shadow-sm flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full border-[0.5px] border-zinc-700 mb-6 overflow-hidden bg-zinc-800">
                {user?.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-500 font-display text-2xl">
                    {user?.firstName?.charAt(0) || "U"}
                  </div>
                )}
              </div>

              <h2 className="text-2xl font-display font-medium text-zinc-100 mb-1">
                {user?.fullName || "Verified User"}
              </h2>
              <p className="text-sm text-zinc-500 font-light mb-6">
                {user?.primaryEmailAddress?.emailAddress || "user@veritas.ai"}
              </p>

              <div className="w-full flex items-center justify-center gap-2 border-t-[0.5px] border-zinc-800 pt-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-zinc-400 font-medium tracking-widest uppercase">
                  System Online
                </span>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className="w-full bg-[#18181b] border-[0.5px] border-red-900/30 text-red-400 hover:bg-red-950/20 hover:border-red-900/50 py-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-3"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Terminate Session
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Real Global Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                <div className="flex items-center gap-3 text-zinc-500 mb-3 relative z-10">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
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
                  </svg>
                  <span className="text-xs font-medium tracking-widest uppercase">
                    Total Simulations
                  </span>
                </div>
                <div className="text-3xl font-display font-medium text-zinc-100 relative z-10">
                  {fetchingStats ? "..." : stats.totalSimulations}
                </div>
              </div>

              <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg
                    className="w-16 h-16 text-amber-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                </div>
                <div className="flex items-center gap-3 text-amber-500 mb-3 relative z-10">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                  <span className="text-xs font-medium tracking-widest uppercase">
                    Avg Match Score
                  </span>
                </div>
                <div className="text-3xl font-display font-medium text-zinc-100 relative z-10">
                  {fetchingStats ? "..." : `${stats.avgMatchScore}%`}
                </div>
              </div>

              <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 relative overflow-hidden">
                <div className="flex items-center gap-3 text-zinc-500 mb-3 relative z-10">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span className="text-xs font-medium tracking-widest uppercase">
                    Hours Analyzed
                  </span>
                </div>
                <div className="text-3xl font-display font-medium text-zinc-100 relative z-10">
                  {fetchingStats ? "..." : stats.hoursAnalyzed}
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-8 flex-1">
              <h3 className="text-lg font-display font-medium text-zinc-100 mb-6">
                System Preferences
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between pb-6 border-b-[0.5px] border-zinc-800">
                  <div>
                    <h4 className="text-sm font-medium text-zinc-200 mb-1">
                      Email Alerts
                    </h4>
                    <p className="text-xs font-light text-zinc-500">
                      Receive notifications when a new report is generated.
                    </p>
                  </div>
                  <button
                    onClick={() => setEmailAlerts(!emailAlerts)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-zinc-700 transition-colors focus:outline-none ${emailAlerts ? "bg-amber-600/20 border-amber-600/50" : "bg-[#18181b]"}`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-3 w-3 transform rounded-full transition-transform ${emailAlerts ? "translate-x-2 bg-amber-500" : "-translate-x-2 bg-zinc-500"}`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between pb-6 border-b-[0.5px] border-zinc-800">
                  <div>
                    <h4 className="text-sm font-medium text-zinc-200 mb-1">
                      Weekly Digest
                    </h4>
                    <p className="text-xs font-light text-zinc-500">
                      Get a summary of your performance improvements.
                    </p>
                  </div>
                  <button
                    onClick={() => setWeeklyReports(!weeklyReports)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-zinc-700 transition-colors focus:outline-none ${weeklyReports ? "bg-amber-600/20 border-amber-600/50" : "bg-[#18181b]"}`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-3 w-3 transform rounded-full transition-transform ${weeklyReports ? "translate-x-2 bg-amber-500" : "-translate-x-2 bg-zinc-500"}`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-zinc-200 mb-1">
                      Data Telemetry
                    </h4>
                    <p className="text-xs font-light text-zinc-500">
                      Allow anonymous structural data sharing to improve Veritas
                      algorithms.
                    </p>
                  </div>
                  <button
                    onClick={() => setDataSharing(!dataSharing)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-zinc-700 transition-colors focus:outline-none ${dataSharing ? "bg-amber-600/20 border-amber-600/50" : "bg-[#18181b]"}`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-3 w-3 transform rounded-full transition-transform ${dataSharing ? "translate-x-2 bg-amber-500" : "-translate-x-2 bg-zinc-500"}`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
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
        <div className="flex flex-col items-center gap-1 text-amber-600">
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
        </div>
      </nav>
    </div>
  );
};

export default Profile;
