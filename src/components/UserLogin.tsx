import React, { useState } from "react";
import { LogIn, ShieldCheck, Mail, Lock, Sparkles, UserCheck, UserPlus, FileText } from "lucide-react";

interface UserLoginProps {
  onLogin: (email: string, fullName: string) => void;
  savedSession?: { email: string; fullName: string } | null;
}

export default function UserLogin({ onLogin, savedSession }: UserLoginProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("ahmadalam15702@gmail.com");
  const [password, setPassword] = useState("••••••••");
  const [fullName, setFullName] = useState("Ahmad Alam");
  const [role, setRole] = useState("Data Scientist");
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onLogin(email, fullName);
      }, 800);
    }, 1200);
  };

  return (
    <div className="max-w-md mx-auto bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-xl flex flex-col gap-6" id="login-container-card">
      <div className="text-center">
        <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="w-6 h-6 text-indigo-400" />
        </div>
        <h2 className="font-display font-bold text-white text-xl tracking-tight">
          {mode === "login" ? "Access Quantum DS Lab" : "Create Developer Profile"}
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          {mode === "login" 
            ? "Authenticate your developer profile to unlock the predictive workflow pipeline" 
            : "Register your workspace profile credentials to deploy advanced machine learning pipelines"}
        </p>
      </div>

      {/* Tabs to switch between Login and Register */}
      <div className="grid grid-cols-2 p-1 bg-slate-950/80 border border-slate-850 rounded-xl">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5 ${
            mode === "login" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <LogIn className="w-3.5 h-3.5" />
          <span>Sign In</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5 ${
            mode === "register" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Register</span>
        </button>
      </div>

      {success ? (
        <div className="bg-emerald-950/20 border border-emerald-900/50 p-6 rounded-xl text-center flex flex-col items-center gap-3 animate-fade-in">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 animate-bounce">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-semibold text-emerald-300 block text-xs">
              {mode === "login" ? "Profile Verified Successfully!" : "Developer Profile Created!"}
            </span>
            <span className="text-slate-400 text-[10px] mt-0.5 block">Loading dataset workspace...</span>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <UserCheck className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-indigo-500 placeholder-slate-600 transition"
                placeholder="Developer Name"
              />
            </div>
          </div>

          <div>
            <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-indigo-500 placeholder-slate-600 transition"
                placeholder="developer@quantum.ds"
              />
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase mb-1.5">
                Developer Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-indigo-500 transition cursor-pointer"
              >
                <option value="Data Scientist">Data Scientist</option>
                <option value="ML Engineer">Machine Learning Engineer</option>
                <option value="Lead Analyst">Lead Data Analyst</option>
                <option value="Workspace Admin">Workspace Administrator</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase mb-1.5">
              Security Token (Password)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <Lock className="w-3.5 h-3.5" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-indigo-500 placeholder-slate-600 transition"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-start gap-2 mt-1">
            <input
              type="checkbox"
              id="remember-me"
              checked={mode === "login" ? true : termsAccepted}
              onChange={(e) => mode === "register" && setTermsAccepted(e.target.checked)}
              className="rounded border-slate-850 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 bg-slate-950 cursor-pointer mt-0.5"
            />
            <label htmlFor="remember-me" className="text-slate-400 text-[10px] select-none cursor-pointer font-sans leading-tight">
              {mode === "login" 
                ? "Remember developer profile on this device" 
                : "I agree to terms of use and data handling policies"}
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || (mode === "register" && !termsAccepted)}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
            id="login-submit-btn"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                {mode === "login" ? <LogIn className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                <span>{mode === "login" ? "Initialize Secured Session" : "Create & Start Session"}</span>
              </>
            )}
          </button>
        </form>
      )}

      {/* Developer Context Note */}
      <div className="border-t border-slate-800/50 pt-4 flex flex-col gap-1.5 bg-slate-950/25 p-3 rounded-xl border border-slate-850/30">
        <div className="flex items-center gap-1.5 text-indigo-400 font-mono font-bold text-[9px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Quick Connect Developer Profiles</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setEmail("ahmadalam15702@gmail.com");
            setFullName("Ahmad Alam");
            setMode("login");
          }}
          className="text-left font-sans text-xs text-slate-300 hover:text-white transition flex justify-between items-center bg-slate-900/40 hover:bg-slate-900 p-2 rounded-lg border border-slate-850 cursor-pointer group"
        >
          <div className="flex flex-col">
            <span className="font-semibold text-slate-200">Ahmad Alam (Lead)</span>
            <span className="text-[9px] text-slate-500 font-mono">ahmadalam15702@gmail.com</span>
          </div>
          <span className="text-[10px] text-indigo-400 font-semibold font-mono opacity-60 group-hover:opacity-100 transition">Select</span>
        </button>
      </div>
    </div>
  );
}
