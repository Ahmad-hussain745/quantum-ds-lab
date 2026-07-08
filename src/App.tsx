import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { preloadedDatasets } from "./utils/datasets";
import { SavedModelRun, Dataset } from "./types";

// Component Modules
import UserLogin from "./components/UserLogin";
import UploadDataset from "./components/UploadDataset";
import DataValidation from "./components/DataValidation";
import DataPreprocessing from "./components/DataPreprocessing";
import InteractiveCharts from "./components/InteractiveCharts";
import DescriptiveStats from "./components/DescriptiveStats";
import AICopilot from "./components/AICopilot";
import EnterpriseEDA from "./components/EnterpriseEDA";
import FeatureEngineering from "./components/FeatureEngineering";
import ModelTraining from "./components/ModelTraining";
import ModelEvaluation from "./components/ModelEvaluation";
import BestModelSelection from "./components/BestModelSelection";
import SaveModel from "./components/SaveModel";
import Prediction from "./components/Prediction";
import Deployment from "./components/Deployment";
import ReportsMonitoring from "./components/ReportsMonitoring";
import MachineLearningSandbox from "./components/MachineLearningSandbox";
import DataConversion from "./components/DataConversion";
import AnomalyDetector from "./components/AnomalyDetector";

// Icons and Component Modules
import {
  Brain,
  Database,
  ShieldCheck,
  ShieldAlert,
  Settings,
  BarChart3,
  Layers,
  Activity,
  Star,
  Save,
  Cpu,
  Server,
  FileText,
  LogIn,
  CheckCircle,
  Lock,
  LogOut,
  ChevronRight,
  Info,
  ChevronLeft,
  ArrowLeft,
  Grid,
  Sparkles,
  UserCheck,
  RefreshCw,
  X,
  Home,
  FolderOpen,
  CheckCircle2,
  BarChart4,
  Eraser,
  Hammer,
  LineChart,
  Search,
  Bot,
  Layers3,
  Award,
  Lightbulb,
  Play,
  Download,
  MessageSquare,
  Sliders
} from "lucide-react";
import StatisticalTesting from "./components/StatisticalTesting";

// 17 options: Home + 16 modular components
const MODULES_LIST = [
  {
    id: "home",
    label: "Home",
    desc: "Main dashboard hub and modules overview",
    icon: Home,
    color: "text-blue-400",
    emoji: "⚡"
  },
  {
    id: "datasets",
    label: "Datasets & Upload",
    desc: "Upload CSV, Excel, or JSON and preview instantly.",
    icon: FolderOpen,
    color: "text-amber-400",
    emoji: "📁"
  },
  {
    id: "validation",
    label: "Data Validation",
    desc: "Check dataset quality and structure for issues.",
    icon: ShieldCheck,
    color: "text-emerald-400",
    emoji: "✅"
  },
  {
    id: "profiling",
    label: "Data Profiling",
    desc: "Missing values, dtypes, duplicates, statistics.",
    icon: BarChart4,
    color: "text-cyan-400",
    emoji: "📊"
  },
  {
    id: "cleaning",
    label: "Data Cleaning",
    desc: "Handle missing values, duplicates, outliers.",
    icon: Eraser,
    color: "text-rose-400",
    emoji: "🧹"
  },
  {
    id: "engineering",
    label: "Feature Engineering",
    desc: "Encoding, scaling, PCA, feature selection.",
    icon: Sliders,
    color: "text-indigo-400",
    emoji: "🔧"
  },
  {
    id: "visualization",
    label: "Visualization",
    desc: "Histograms, correlation matrix, scatter plots.",
    icon: LineChart,
    color: "text-orange-400",
    emoji: "📈"
  },
  {
    id: "eda",
    label: "EDA",
    desc: "Full statistical summary and distributions.",
    icon: Search,
    color: "text-teal-400",
    emoji: "🔍"
  },
  {
    id: "automl",
    label: "AutoML Training",
    desc: "Train classification/regression models in one click.",
    icon: Bot,
    color: "text-yellow-400",
    emoji: "🤖"
  },
  {
    id: "deeplearning",
    label: "Deep Learning",
    desc: "Train an Artificial Neural Network (ANN).",
    icon: Layers3,
    color: "text-purple-400",
    emoji: "🧠"
  },
  {
    id: "ml_workbench",
    label: "ML Lifecycle Sandbox",
    desc: "Run unsupervised clustering, ensemble models, and time-series forecasting.",
    icon: Cpu,
    color: "text-violet-400",
    emoji: "🔬"
  },
  {
    id: "anomalies",
    label: "Anomaly & Fraud Detection",
    desc: "Isolate anomalous behavior, flag fraud indices, and purge outlier vectors.",
    icon: ShieldAlert,
    color: "text-rose-400",
    emoji: "🚨"
  },
  {
    id: "evaluation",
    label: "Model Evaluation",
    desc: "Confusion matrix, ROC curve, regression metrics.",
    icon: Award,
    color: "text-pink-400",
    emoji: "📐"
  },
  {
    id: "explainability",
    label: "Explainability",
    desc: "Understand feature importance behind predictions.",
    icon: Lightbulb,
    color: "text-sky-400",
    emoji: "💡"
  },
  {
    id: "prediction",
    label: "Prediction",
    desc: "Run predictions on new data with a trained model.",
    icon: Play,
    color: "text-emerald-500",
    emoji: "🔮"
  },
  {
    id: "deployment",
    label: "Model Deployment",
    desc: "Deploy champion models to production API endpoints instantly.",
    icon: Server,
    color: "text-indigo-400",
    emoji: "🚀"
  },
  {
    id: "reports",
    label: "Reports",
    desc: "Generate and download a PDF dataset report.",
    icon: FileText,
    color: "text-slate-400",
    emoji: "📄"
  },
  {
    id: "export",
    label: "Export Center",
    desc: "Download all datasets, models, and reports.",
    icon: Download,
    color: "text-indigo-500",
    emoji: "⬇️"
  },
  {
    id: "conversion",
    label: "Data Conversion",
    desc: "Interconvert datasets across CSV, JSON, Excel, XML, SQL, and Markdown.",
    icon: RefreshCw,
    color: "text-violet-400",
    emoji: "🔄"
  },
  {
    id: "chatbot",
    label: "Chatbot",
    desc: "Ask questions about your dataset in plain English.",
    icon: MessageSquare,
    color: "text-pink-500",
    emoji: "💬"
  },
  {
    id: "settings",
    label: "Settings",
    desc: "Manage your account and preferences.",
    icon: Settings,
    color: "text-slate-500",
    emoji: "⚙️"
  }
];

const MODULES_SEQUENCE = [
  "datasets", "validation", "profiling", "cleaning", "engineering",
  "visualization", "eda", "automl", "deeplearning", "ml_workbench", "anomalies", "evaluation",
  "explainability", "prediction", "deployment", "reports", "export", "conversion", "chatbot", "settings"
];

export default function App() {
  // Session States
  const [userProfile, setUserProfile] = useState<{ email: string; fullName: string } | null>(null);
  
  // Dataset States
  const [activeDataset, setActiveDataset] = useState(() => preloadedDatasets.Titanic());

  // Active module ID mapping (e.g. "home", "datasets", etc.)
  const [activeModuleId, setActiveModuleId] = useState<string>("home");

  // View state: "home" | "module"
  const [viewMode, setViewMode] = useState<"home" | "module">("home");

  // Local warning toast state
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  // Model states across modules
  const [modelRuns, setModelRuns] = useState<SavedModelRun[]>([]);
  const [activeChampion, setActiveChampion] = useState<SavedModelRun | null>(null);

  // EDA local view tab: "plotter" | "descriptive" | "copilot" | "enterprise"
  const [edaView, setEdaView] = useState<"plotter" | "descriptive" | "copilot" | "enterprise">("enterprise");

  const numericCount = useMemo(() => {
    return activeDataset.metadata.filter((m) => m.type === "numeric").length;
  }, [activeDataset]);

  const categoricalCount = useMemo(() => {
    return activeDataset.metadata.filter((m) => m.type !== "numeric").length;
  }, [activeDataset]);

  const handleLogin = (email: string, fullName: string) => {
    setUserProfile({ email, fullName });
    setActiveModuleId("home");
    setViewMode("home");
  };

  const handleLogout = () => {
    setUserProfile(null);
    setActiveModuleId("home");
    setViewMode("home");
    setModelRuns([]);
    setActiveChampion(null);
  };

  const advanceModule = () => {
    const currentIndex = MODULES_SEQUENCE.indexOf(activeModuleId);
    if (currentIndex !== -1 && currentIndex < MODULES_SEQUENCE.length - 1) {
      const nextModuleId = MODULES_SEQUENCE[currentIndex + 1];
      setActiveModuleId(nextModuleId);
      setViewMode("module");
    } else {
      setActiveModuleId("home");
      setViewMode("home");
    }
  };

  // Register trained model run
  const handleModelTrained = (run: SavedModelRun) => {
    setModelRuns((prev) => [run, ...prev]);
    setActiveChampion(run);
  };

  const handleResetWorkflow = () => {
    setActiveModuleId("home");
    setModelRuns([]);
    setActiveChampion(null);
    setViewMode("home");
  };

  // Render the Settings Panel internally
  const renderSettingsPanel = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="settings-panel">
        <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-indigo-400 font-mono font-bold text-xs uppercase tracking-wider">
            <Settings className="w-4 h-4 text-indigo-400" />
            <span>Workspace Settings & Preferences</span>
          </div>
          <h3 className="text-white font-bold text-lg">Platform Dashboard Configuration</h3>
          <p className="text-xs text-slate-400">
            Customize parameters, reset simulated model runs, inspect active dataset sizes, or clear cached preprocessed variables inside your sandbox workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Active Workspace Stats */}
          <div className="bg-[#0e1726]/40 border border-slate-800/80 p-5 rounded-2xl space-y-4">
            <h4 className="text-white font-bold text-sm border-b border-slate-800 pb-2">Active Sandbox Statistics</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">User Profile Name:</span>
                <span className="text-white font-semibold">{userProfile?.fullName}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Profile Access Level:</span>
                <span className="px-2 py-0.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 text-[10px] font-mono rounded font-bold">ENTERPRISE ADMIN</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Loaded Dataset:</span>
                <span className="text-emerald-400 font-semibold font-mono">{activeDataset.name}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Dataset Dimensions:</span>
                <span className="text-white font-mono">{activeDataset.rows.length} rows × {activeDataset.columns.length} cols</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Simulated Training Runs:</span>
                <span className="text-indigo-400 font-semibold">{modelRuns.length} models trained</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Active Champion algorithm:</span>
                <span className="text-amber-400 font-semibold">{activeChampion ? activeChampion.algorithm : "None Locked"}</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-[#0e1726]/40 border border-slate-800/80 p-5 rounded-2xl space-y-4">
            <h4 className="text-white font-bold text-sm border-b border-slate-800 pb-2">Destructive Reset Controls</h4>
            <p className="text-xs text-slate-400 leading-normal">
              Resetting will clear all currently preprocessed dataset variables, discard trained model leaderboards, and lock subsequent pipelines to re-initialize your baseline diagnostics.
            </p>
            <div className="space-y-3 pt-2">
              <button
                onClick={handleResetWorkflow}
                className="w-full py-2.5 px-4 bg-rose-600/10 hover:bg-rose-600 border border-rose-500/30 text-rose-300 hover:text-white rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reset Sandbox Workspace</span>
              </button>
              
              <button
                onClick={() => {
                  setActiveDataset(preloadedDatasets.Titanic());
                  setWarningMessage("Dataset successfully restored to Titanic's baseline defaults.");
                  setTimeout(() => setWarningMessage(null), 3000);
                }}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Database className="w-4 h-4 text-emerald-400" />
                <span>Restore Titanic Default Dataset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderActiveModule = () => {
    switch (activeModuleId) {
      case "datasets":
        return (
          <UploadDataset
            activeDataset={activeDataset}
            onDatasetChange={setActiveDataset}
            onProceed={advanceModule}
          />
        );
      case "validation":
        return (
          <DataValidation
            activeDataset={activeDataset}
            onDatasetChange={setActiveDataset}
            onProceed={advanceModule}
          />
        );
      case "profiling":
        return (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl">
              <h3 className="text-white font-bold text-sm mb-1.5">Descriptive Statistics & Profiling</h3>
              <p className="text-xs text-slate-400">View continuous metrics, quantiles, mode distributions, and general information about categorical features.</p>
            </div>
            <DescriptiveStats dataset={activeDataset} />
            <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl mt-4">
              <h3 className="text-white font-bold text-sm mb-1.5">Statistical Testing Workbench</h3>
              <p className="text-xs text-slate-400">Perform pairwise T-Tests and run feature-to-feature Pearson correlations.</p>
            </div>
            <StatisticalTesting dataset={activeDataset} />
          </div>
        );
      case "cleaning":
        return (
          <DataPreprocessing
            activeDataset={activeDataset}
            onDatasetChange={setActiveDataset}
            onProceed={advanceModule}
          />
        );
      case "engineering":
        return (
          <FeatureEngineering
            activeDataset={activeDataset}
            onDatasetChange={setActiveDataset}
            onProceed={advanceModule}
          />
        );
      case "visualization":
        return (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl">
              <h3 className="text-white font-bold text-sm mb-1.5">Advanced Visual Plotter</h3>
              <p className="text-xs text-slate-400">Generate fully customizable histograms, cross-tabulations, and correlation matrices.</p>
            </div>
            <InteractiveCharts dataset={activeDataset} />
          </div>
        );
      case "eda":
        return (
          <div className="flex flex-col gap-6 animate-fade-in" id="eda-module-view">
            <div className="flex justify-between items-center bg-slate-900/40 border border-slate-800/80 p-3 rounded-2xl" id="eda-workbench-nav">
              <div className="font-sans text-xs text-slate-400">
                EDA Mode: <strong className="text-white font-semibold capitalize">{edaView === "enterprise" ? "Enterprise 23-Step Auto-EDA" : edaView}</strong>
              </div>
              <div className="bg-slate-950/50 p-1 rounded-xl border border-slate-800/80 flex items-center gap-1" id="eda-view-tabs">
                <button
                  onClick={() => setEdaView("enterprise")}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition cursor-pointer ${
                    edaView === "enterprise" ? "bg-[#1d293d] text-[#38bdf8]" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Enterprise Suite (23-Steps)
                </button>
                <button
                  onClick={() => setEdaView("plotter")}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition cursor-pointer ${
                    edaView === "plotter" ? "bg-[#1d293d] text-[#38bdf8]" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Visual Plotter
                </button>
                <button
                  onClick={() => setEdaView("descriptive")}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition cursor-pointer ${
                    edaView === "descriptive" ? "bg-[#1d293d] text-[#38bdf8]" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Descriptive Stats
                </button>
                <button
                  onClick={() => setEdaView("copilot")}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition cursor-pointer ${
                    edaView === "copilot" ? "bg-[#1d293d] text-[#38bdf8]" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  AI Copilot
                </button>
              </div>
            </div>

            {edaView === "enterprise" ? (
              <EnterpriseEDA dataset={activeDataset} />
            ) : edaView === "plotter" ? (
              <InteractiveCharts dataset={activeDataset} />
            ) : edaView === "descriptive" ? (
              <DescriptiveStats dataset={activeDataset} />
            ) : (
              <AICopilot dataset={activeDataset} />
            )}
          </div>
        );
      case "automl":
        return (
          <ModelTraining
            activeDataset={activeDataset}
            onModelTrained={handleModelTrained}
            onProceed={advanceModule}
          />
        );
      case "deeplearning":
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-indigo-950/40 via-indigo-900/10 to-transparent border border-indigo-500/20 p-5 rounded-2xl">
              <h3 className="text-indigo-400 font-bold text-sm mb-1.5">Deep Learning Core</h3>
              <p className="text-xs text-slate-400">Configure and train an Artificial Neural Network (ANN) with custom hidden layer architectures, activation functions (ReLU, Sigmoid, Tanh), and optimization epochs.</p>
            </div>
            <ModelTraining
              activeDataset={activeDataset}
              onModelTrained={handleModelTrained}
              onProceed={advanceModule}
            />
          </div>
        );
      case "ml_workbench":
        return (
          <MachineLearningSandbox
            dataset={activeDataset}
          />
        );
      case "anomalies":
        return (
          <AnomalyDetector
            activeDataset={activeDataset}
            onDatasetChange={setActiveDataset}
            onProceed={advanceModule}
          />
        );
      case "evaluation":
        return (
          <ModelEvaluation
            activeModel={activeChampion}
            onProceed={advanceModule}
          />
        );
      case "explainability":
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl">
              <h3 className="text-white font-bold text-sm mb-1.5">Model Explainability & Feature Importance</h3>
              <p className="text-xs text-slate-400">Review relative coefficient weights and Gini importance metrics on features contributing to correct classification outputs.</p>
            </div>
            <BestModelSelection
              modelRuns={modelRuns}
              activeChampion={activeChampion}
              onSelectChampion={setActiveChampion}
              onProceed={advanceModule}
            />
          </div>
        );
      case "prediction":
        return (
          <Prediction
            activeChampion={activeChampion}
            activeDataset={activeDataset}
            onProceed={advanceModule}
          />
        );
      case "deployment":
        return (
          <Deployment
            activeChampion={activeChampion}
            onProceed={advanceModule}
          />
        );
      case "reports":
        return (
          <ReportsMonitoring
            activeChampion={activeChampion}
            activeDataset={activeDataset}
            onResetWorkflow={handleResetWorkflow}
          />
        );
      case "export":
        return (
          <SaveModel
            activeChampion={activeChampion}
            onProceed={advanceModule}
          />
        );
      case "conversion":
        return (
          <DataConversion dataset={activeDataset} />
        );
      case "chatbot":
        return (
          <AICopilot dataset={activeDataset} />
        );
      case "settings":
        return renderSettingsPanel();
      default:
        return (
          <div className="p-8 text-center bg-slate-900/40 rounded-2xl border border-slate-800/80">
            <p className="text-sm text-slate-400">Component mapping in progress...</p>
          </div>
        );
    }
  };

  // 1. NOT LOGGED IN - FULL SCREEN AUTH SPLASH PAGE
  if (!userProfile) {
    return (
      <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden" id="auth-root-container">
        {/* Decorative ambient background glows */}
        <div className="absolute top-[-10%] left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-full max-w-md space-y-8 z-10" id="auth-inner-box">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 animate-pulse" />
              {/* Spinning quantum particles */}
              <div className="absolute inset-1.5 rounded-xl border border-dashed border-cyan-400/40 animate-[spin_8s_linear_infinite]" />
              {/* Main inner badge */}
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 border border-indigo-400/20">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-amber-400 animate-bounce" />
            </div>
            
            <h1 className="font-display font-extrabold text-white text-3.5xl tracking-tight leading-none animate-fade-in" id="branding-title">
              Quantum <span className="text-indigo-400">DS Lab</span>
            </h1>
            <span className="inline-block mt-3 px-3 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-[10px] text-slate-400 font-mono leading-none font-semibold">
              ✨ ENTERPRISE LABORATORY v3.0
            </span>
            <p className="text-slate-400 text-xs mt-4 font-sans max-w-sm mx-auto leading-relaxed">
              An advanced, high-performance sandbox for end-to-end automated machine learning, data profiling, feature engineering, and predictive pipelines.
            </p>
          </div>

          <UserLogin onLogin={handleLogin} savedSession={userProfile} />
        </div>
      </div>
    );
  }

  // 2. LOGGED IN - CORE SIDEBAR AND WORKSPACE SYSTEM (Perfect Match of User's Image layout)
  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 relative" id="app-workspace-root">
      
      {/* LEFT SIDEBAR PANEL */}
      <aside className="w-64 bg-[#090e1a] border-r border-slate-850/80 flex flex-col shrink-0 sticky top-0 h-screen" id="app-sidebar">
        {/* Logo Branding */}
        <div className="p-5 border-b border-slate-850/80 flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-400/30 shrink-0">
            <Brain className="w-4.5 h-4.5 text-white animate-pulse" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-cyan-400 rounded-full border border-[#090e1a] animate-ping" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-white text-sm tracking-tight leading-none">
              Quantum <span className="text-indigo-400">DS Lab</span>
            </h1>
            <p className="text-[9px] text-slate-500 font-mono mt-1 uppercase tracking-wider leading-none">Enterprise Suite</p>
          </div>
        </div>

        {/* Scrollable Navigation links list */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1" id="sidebar-navigation">
          {MODULES_LIST.map((module) => {
            const isCurrent = activeModuleId === module.id;
            const Icon = module.icon;

            return (
              <button
                key={module.id}
                onClick={() => {
                  setActiveModuleId(module.id);
                  if (module.id === "home") {
                    setViewMode("home");
                  } else {
                    setViewMode("module");
                  }
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all duration-150 cursor-pointer border ${
                  isCurrent
                    ? "bg-[#1d293d] border-[#1e293b] text-[#38bdf8]"
                    : "text-slate-400 hover:text-slate-200 hover:bg-[#111827]/40 border-transparent"
                }`}
                id={`sidebar-link-${module.id}`}
              >
                <div className={`w-4 h-4 flex items-center justify-center shrink-0 ${module.color}`}>
                  <Icon className="w-full h-full" />
                </div>
                <span className="truncate">{module.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* RIGHT WORKSPACE COLUMN */}
      <div className="flex-1 flex flex-col min-w-0" id="right-workspace-col">
        
        {/* TOP HEADER PANEL */}
        <header className="bg-slate-900/40 backdrop-blur-md border-b border-slate-850 py-4 px-6 flex items-center justify-between sticky top-0 z-40" id="main-header">
          {/* Active step or path name indicator */}
          <div className="flex items-center gap-3" id="header-brand-logo">
            <div className="font-sans text-xs text-slate-400">
              {viewMode === "home" ? (
                <span className="font-medium text-slate-400">Dashboard Hub / Home</span>
              ) : (
                <div className="flex items-center gap-1.5 text-slate-500">
                  <span>Dashboard Hub</span>
                  <ChevronRight className="w-3 h-3 text-slate-600" />
                  <span className="text-indigo-400 font-semibold">
                    {MODULES_LIST.find((m) => m.id === activeModuleId)?.label}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right side user badge & red Logout button */}
          <div className="flex items-center gap-4" id="header-session-badges">
            {userProfile && (
              <div className="flex items-center gap-4" id="user-badge">
                <span className="text-slate-300 text-xs font-medium">
                  Hi, {userProfile.fullName}
                </span>
                <button
                  onClick={handleLogout}
                  className="border border-rose-600 hover:bg-rose-600 text-rose-500 hover:text-white px-3.5 py-1.5 rounded text-xs transition cursor-pointer font-bold leading-none"
                  id="logout-btn"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Floating alert warnings for locked state */}
        <AnimatePresence>
          {warningMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4"
              id="locked-alert-toast"
            >
              <div className="bg-slate-900 border border-indigo-500 text-indigo-200 px-4 py-3.5 rounded-xl shadow-2xl flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5 animate-bounce" />
                <div className="flex-1 font-sans text-xs">
                  <p className="text-slate-300 leading-normal">{warningMessage}</p>
                </div>
                <button onClick={() => setWarningMessage(null)} className="p-1 text-slate-400 hover:text-white transition">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN BODY CANVAS */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto" id="app-main-content">
          <AnimatePresence mode="wait">
            {viewMode === "home" ? (
              
              // ==================== A. DASHBOARD HOME VIEW ====================
              <motion.div
                key="home-dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.18 }}
                className="space-y-8"
                id="home-dashboard-stage"
              >
                {/* WELCOME BACK SUBTITLE */}
                <div className="text-center space-y-4 pt-6 max-w-3xl mx-auto" id="welcome-header-container">
                  {/* Majestic Centered Logo */}
                  <div className="relative w-20 h-20 mx-auto flex items-center justify-center" id="centered-welcome-logo">
                    {/* Ring 1 - Spinning Outer */}
                    <div className="absolute inset-0 rounded-3xl border border-dashed border-indigo-500/30 animate-[spin_12s_linear_infinite]" />
                    {/* Ring 2 - Pulsing Middle */}
                    <div className="absolute inset-2.5 rounded-2xl bg-indigo-500/5 border border-cyan-500/20 animate-pulse" />
                    {/* Ring 3 - Inner Core Badge */}
                    <div className="relative w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center shadow-xl shadow-indigo-600/30 border border-indigo-400/30">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    {/* Floating Accent Sparkles */}
                    <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-400 animate-bounce" />
                    <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-[#020617] animate-ping" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-indigo-400 font-mono font-extrabold text-[10px] uppercase tracking-widest bg-indigo-950/40 p-1.5 px-3.5 rounded-full border border-indigo-900/30 w-fit mx-auto block leading-none">
                      WELCOME BACK, {userProfile.fullName.toUpperCase()}
                    </span>
                    
                    <h1 className="font-display font-black text-white text-3xl md:text-5xl tracking-tight leading-none pt-2" id="dashboard-title">
                      Quantum <span className="text-indigo-400">DS Lab</span>
                    </h1>
                    
                    <p className="text-slate-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed pt-1">
                      Every stage of the advanced data science lifecycle — from raw data ingestion, automated profiling, and statistical testing, to feature engineering, AutoML neural training, and real-time inference playground.
                    </p>
                  </div>
                </div>

                {/* 16 CARDS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6" id="dashboard-modules-grid">
                  {MODULES_LIST.filter(m => m.id !== "home").map((module) => {
                    return (
                      <div
                        key={module.id}
                        id={`module-card-${module.id}`}
                        onClick={() => {
                          setActiveModuleId(module.id);
                          setViewMode("module");
                        }}
                        className="bg-[#0e1726]/60 hover:bg-[#152033]/80 border border-slate-800/80 hover:border-slate-700/80 p-6 rounded-2xl transition-all duration-200 cursor-pointer group flex flex-col justify-between h-44 shadow-sm relative overflow-hidden"
                      >
                        {/* Accent Glow for hover */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-600/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition duration-300" />

                        {/* Emoji or icon */}
                        <div className="flex justify-between items-start">
                          <span className="text-2xl leading-none">{module.emoji}</span>
                          <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">
                            SYSTEM
                          </span>
                        </div>

                        {/* Title and description */}
                        <div className="space-y-1 font-sans">
                          <span className="block text-sm font-bold tracking-tight text-slate-100 group-hover:text-indigo-400 transition duration-150">
                            {module.label}
                          </span>
                          <p className="text-slate-400 text-xs leading-normal">
                            {module.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              
              // ==================== B. SEPARATE PAGE MODULE WORKSPACE ====================
              <motion.div
                key="module-workspace"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.18 }}
                className="space-y-6"
                id="module-workspace-stage"
              >
                {/* Back button breadcrumb bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 border border-slate-850 p-4 rounded-2xl shadow-sm" id="module-back-bar">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {
                        setActiveModuleId("home");
                        setViewMode("home");
                      }}
                      className="p-2 px-3.5 rounded-xl bg-slate-950/80 border border-slate-850 hover:border-slate-700/80 text-slate-300 hover:text-white transition flex items-center gap-2 cursor-pointer text-xs font-semibold font-sans group"
                      id="back-to-hub-btn"
                    >
                      <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform duration-150" />
                      <span>Back to Dashboard</span>
                    </button>

                    <div className="hidden sm:block h-6 w-[1px] bg-slate-850" />

                    <h2 className="text-white font-semibold text-sm truncate" id="active-module-title">
                      {MODULES_LIST.find((m) => m.id === activeModuleId)?.label} Module
                    </h2>
                  </div>

                  {/* Active dataset indicator */}
                  <div className="text-[10px] bg-indigo-950/30 border border-indigo-900/40 p-2 rounded-xl text-indigo-400 font-mono">
                    Active dataset: <strong className="text-slate-200">{activeDataset.name}</strong> ({activeDataset.rows.length} rows)
                  </div>
                </div>

                {/* Workspace Canvas Area */}
                <div className="bg-slate-900/10 min-h-[500px]" id="active-module-stage-canvas">
                  {renderActiveModule()}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
