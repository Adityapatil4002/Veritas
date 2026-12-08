import { SignUp } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const appearance = {
  variables: {
    colorPrimary: "#d97706",
    colorBackground: "#1c1c1f",
    colorText: "#f4f4f5",
    colorTextSecondary: "#a1a1aa",
    colorInputBackground: "#18181b",
    colorInputText: "#f4f4f5",
    colorDanger: "#f87171",
    borderRadius: "0.5rem",
    fontSize: "0.9375rem",
  },
  elements: {
    rootBox: "w-full",
    cardBox: "w-full shadow-none",
    card: "w-full max-w-full bg-transparent shadow-none border-0 p-0 gap-5",
    main: "gap-5 w-full",
    headerTitle: "hidden",
    headerSubtitle: "hidden",
    socialButtonsBlockButton:
      "w-full bg-[#18181b] border border-zinc-700 hover:bg-zinc-800 hover:border-zinc-500 text-zinc-200 h-12 transition-all duration-300 ease-out",
    socialButtonsBlockButtonText: "text-zinc-200 font-medium",
    dividerLine: "bg-zinc-800",
    dividerText: "text-zinc-500 font-light",
    formFieldLabel: "text-zinc-400 font-medium",
    formFieldInput:
      "w-full bg-[#18181b] border border-zinc-700 text-zinc-200 h-12 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/20 transition-all duration-300",
    formButtonPrimary:
      "w-full bg-amber-600 hover:bg-amber-700 text-white font-medium h-12 transition-colors duration-300",
    footerActionLink: "text-amber-600 hover:text-amber-500 transition-colors",
    footer: "hidden",
  },
};

const steps = [
  { label: "Extracting experience...", delay: "0ms" },
  { label: "Identifying skills...", delay: "500ms" },
  { label: "Analyzing achievements...", delay: "1000ms" },
];

const Register = () => {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#18181b] font-sans text-[#f4f4f5] lg:flex-row">
      <style>{`
        @keyframes veritas-scan {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>

      {/* ==================== LEFT ==================== */}
      <section className="flex min-h-screen w-full min-w-0 flex-col px-5 py-8 sm:px-10 sm:py-10 xl:px-20 lg:w-1/2 lg:border-r lg:border-zinc-800">
        {/* Brand */}
        <header className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-amber-600 font-display text-lg font-semibold text-white">
            V
          </div>
          <span className="font-display text-xl font-medium tracking-wide">
            Veritas
          </span>
        </header>

        {/* Main */}
        <main className="flex flex-1 items-center py-10">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 sm:mb-10">
              <h1 className="mb-3 font-display text-3xl font-medium tracking-tight sm:mb-4 sm:text-4xl xl:text-5xl">
                Create account
              </h1>
              <p className="text-base font-light leading-relaxed text-zinc-400 sm:text-lg">
                Start analyzing talent and generating insights with AI.
              </p>
            </div>

            {/* Clerk card */}
            <div className="w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-sm sm:p-8">
              <SignUp
                path="/register"
                routing="path"
                signInUrl="/login"
                fallbackRedirectUrl="/"
                appearance={appearance}
              />
            </div>

            <p className="mt-6 text-center text-sm text-zinc-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-amber-600 transition-colors hover:text-amber-500"
              >
                Sign in
              </Link>
            </p>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center text-xs font-light text-zinc-600 sm:text-sm lg:text-left">
          © 2026 Veritas. All rights reserved.
        </footer>
      </section>

      {/* ==================== RIGHT (desktop only) ==================== */}
      <aside className="relative hidden min-w-0 items-center justify-center overflow-hidden p-10 lg:flex lg:w-1/2 xl:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#27272a_0%,_#18181b_70%)] opacity-60" />

        <div className="relative z-10 w-full max-w-sm">
          {/* Connector line */}
          <div
            aria-hidden
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-zinc-700 to-transparent"
          />

          <div className="relative space-y-6">
            {/* Resume */}
            <div className="relative flex items-center gap-4 rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-lg transition-transform duration-500 hover:-translate-y-1">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-800 text-[11px] font-medium tracking-widest text-zinc-300">
                PDF
              </div>
              <div className="min-w-0">
                <h4 className="truncate font-medium tracking-wide text-zinc-200">
                  Resume.pdf
                </h4>
                <p className="mt-0.5 text-sm font-light text-zinc-500">
                  Active session
                </p>
              </div>
            </div>

            {/* Extracting */}
            <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-lg">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-amber-600/10 to-transparent"
                style={{ animation: "veritas-scan 3s ease-in-out infinite" }}
              />
              <div className="relative space-y-4">
                {steps.map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center gap-4 text-sm tracking-wide text-zinc-400"
                  >
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span
                        className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75"
                        style={{ animationDelay: step.delay }}
                      />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-600" />
                    </span>
                    <span className="min-w-0">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Report */}
            <div className="rounded-xl border border-zinc-800 bg-[#1c1c1f] p-5 shadow-lg">
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="font-medium tracking-wide text-zinc-200">
                  Interview Report
                </span>
                <span className="font-display font-medium text-amber-500">
                  92%
                </span>
              </div>
              <p className="mb-6 text-sm font-light leading-relaxed text-zinc-400">
                Strong product sense with proven leadership. Recommended for
                senior roles based on verbal markers.
              </p>
              <div className="h-0.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-[92%] rounded-full bg-amber-600 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Register;
