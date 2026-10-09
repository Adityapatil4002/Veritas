import { SignIn } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen w-full bg-[#18181b] text-[#f4f4f5] flex font-sans">
      {/* ==================== LEFT SIDE ==================== */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between px-8 lg:px-20 py-12 border-r-[0.5px] border-zinc-800">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-amber-600 text-white rounded-[4px] flex items-center justify-center font-display font-semibold text-lg tracking-wider">
            V
          </div>
          <span className="font-display font-medium text-xl tracking-wide">
            Veritas
          </span>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center max-w-md w-full mx-auto py-12">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-4">
              Welcome back
            </h1>
            <p className="text-zinc-400 text-lg font-light leading-relaxed">
              Sign in to continue analyzing talent with AI.
            </p>
          </div>

          {/* Clerk Form */}
          <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-8 mb-8 shadow-sm">
            <SignIn
              path="/login"
              routing="path"
              signUpUrl="/register"
              fallbackRedirectUrl="/"
              appearance={{
                variables: {
                  colorPrimary: "#d97706", // amber-600
                  colorBackground: "transparent",
                  colorText: "#f4f4f5",
                  colorTextSecondary: "#a1a1aa",
                  colorInputBackground: "#18181b",
                  colorInputText: "#f4f4f5",
                  borderRadius: "6px", // Sharper, more editorial corners
                },
                elements: {
                  rootBox: "w-full",
                  card: "bg-transparent shadow-none border-0 p-0 gap-5",
                  headerTitle: "hidden",
                  headerSubtitle: "hidden",
                  socialButtonsBlockButton:
                    "bg-[#18181b] border-[0.5px] border-zinc-700 hover:bg-zinc-800 hover:border-zinc-500 text-zinc-200 h-12 transition-all duration-300 ease-out",
                  dividerLine: "bg-zinc-800",
                  dividerText: "text-zinc-500 font-light",
                  formFieldInput:
                    "bg-[#18181b] border-[0.5px] border-zinc-700 text-zinc-200 h-12 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/20 transition-all duration-300",
                  formButtonPrimary:
                    "bg-amber-600 hover:bg-amber-700 text-white font-medium h-12 transition-colors duration-300",
                  footerActionLink:
                    "text-amber-600 hover:text-amber-500 transition-colors",
                  formFieldLabel: "text-zinc-400 font-medium mb-1.5",
                  footer: "hidden",
                },
              }}
            />
          </div>

          <p className="text-center text-zinc-500 text-sm">
            New to Veritas?{" "}
            <Link
              to="/register"
              className="text-amber-600 hover:text-amber-500 font-medium transition-colors"
            >
              Create an account
            </Link>
          </p>
        </div>

        {/* Footer */}
        <div className="text-sm text-zinc-600 font-light">
          © 2026 Veritas. All rights reserved.
        </div>
      </div>

      {/* ==================== RIGHT SIDE ==================== */}
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-[#18181b] relative overflow-hidden">
        {/* Soft Charcoal Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#27272a_0%,_#18181b_70%)] opacity-50"></div>

        <div className="relative z-10 w-full max-w-sm px-6 space-y-6">
          {/* Decorative subtle line connecting the cards */}
          <div className="absolute left-[3.25rem] top-12 bottom-12 w-[1px] bg-gradient-to-b from-transparent via-zinc-700 to-transparent z-[-1]"></div>

          {/* Stage 1 - Resume */}
          <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 flex items-center gap-5 shadow-lg transform transition-transform duration-700 hover:-translate-y-1">
            <div className="w-12 h-12 bg-zinc-800 border-[0.5px] border-zinc-700 text-zinc-300 rounded-md flex items-center justify-center font-medium text-xs tracking-widest shrink-0">
              PDF
            </div>
            <div>
              <h4 className="text-zinc-200 font-medium tracking-wide">
                Resume.pdf
              </h4>
              <p className="text-zinc-500 text-sm font-light mt-0.5">
                Active session
              </p>
            </div>
          </div>

          {/* Stage 2 - Extracting (Continuous Animation) */}
          <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 space-y-5 shadow-lg relative overflow-hidden">
            {/* Subtle scanning highlight loop */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-600/5 to-transparent h-[200%] animate-[spin_4s_linear_infinite] opacity-30"></div>

            <div className="relative flex items-center gap-4 text-zinc-400 text-sm tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
              </span>
              Extracting experience...
            </div>
            <div className="relative flex items-center gap-4 text-zinc-400 text-sm tracking-wide">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"
                  style={{ animationDelay: "500ms" }}
                ></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
              </span>
              Identifying skills...
            </div>
            <div className="relative flex items-center gap-4 text-zinc-400 text-sm tracking-wide">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"
                  style={{ animationDelay: "1000ms" }}
                ></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
              </span>
              Analyzing achievements...
            </div>
          </div>

          {/* Stage 3 - Report */}
          <div className="bg-[#1c1c1f] border-[0.5px] border-zinc-800 rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-5">
              <span className="font-medium text-zinc-200 tracking-wide">
                Interview Report
              </span>
              <span className="text-amber-500 font-display font-medium">
                92%
              </span>
            </div>
            <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">
              Strong product sense with proven leadership. Recommended for
              senior roles based on verbal markers.
            </p>
            {/* Continuous breathing progress bar */}
            <div className="h-[2px] bg-zinc-800 w-full overflow-hidden">
              <div className="h-full w-[92%] bg-amber-600 animate-pulse relative">
                <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/20"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
