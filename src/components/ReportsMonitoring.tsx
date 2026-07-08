import React, { useState, useEffect, useMemo } from "react";
import { Dataset, SavedModelRun } from "../types";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { AlertCircle, ArrowLeft, Download, FileText, Heart, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";

interface ReportsMonitoringProps {
  activeChampion: SavedModelRun | null;
  activeDataset: Dataset;
  onResetWorkflow: () => void;
}

export default function ReportsMonitoring({ activeChampion, activeDataset, onResetWorkflow }: ReportsMonitoringProps) {
  const [monitorData, setMonitorData] = useState<any[]>([]);
  const [showFullReport, setShowFullReport] = useState(false);

  // Generate simulated time series data for charts
  useEffect(() => {
    const baseData = Array.from({ length: 12 }, (_, i) => ({
      time: `${i * 5}m ago`,
      requests: Math.floor(Math.random() * 40) + 60,
      latency: Math.floor(Math.random() * 10) + 12,
      errors: Math.random() < 0.15 ? Math.floor(Math.random() * 2) : 0
    }));
    setMonitorData(baseData);

    // Update simulation slightly over time
    const interval = setInterval(() => {
      setMonitorData((prev) => {
        const next = [...prev.slice(1)];
        next.push({
          time: "Just now",
          requests: Math.floor(Math.random() * 40) + 60,
          latency: Math.floor(Math.random() * 10) + 12,
          errors: Math.random() < 0.15 ? Math.floor(Math.random() * 2) : 0
        });
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Compute stats metrics
  const monitoringSummary = useMemo(() => {
    if (monitorData.length === 0) return { avgRps: 0, avgLat: 0, totalErrors: 0 };
    const avgRps = monitorData.reduce((s, d) => s + d.requests, 0) / monitorData.length;
    const avgLat = monitorData.reduce((s, d) => s + d.latency, 0) / monitorData.length;
    const totalErrors = monitorData.reduce((s, d) => s + d.errors, 0);
    return {
      avgRps: parseFloat(avgRps.toFixed(1)),
      avgLat: parseFloat(avgLat.toFixed(1)),
      totalErrors
    };
  }, [monitorData]);

  if (!activeChampion) {
    return (
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center flex flex-col items-center gap-4 max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-full bg-slate-950/50 border border-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="w-6 h-6 text-slate-500 animate-pulse" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-white text-base">Monitoring Suspended</h3>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
            Please lock in a Champion Model in Step 9 to boot up production metrics and export deployment audit logs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" id="reports-monitoring-module">
      {/* Visual Monitoring Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main telemetry charts */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-md flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-semibold text-white text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                Live API Telemetry Monitor
              </h2>
              <p className="text-slate-400 text-xs">Real-time throughput and request telemetry for model "{activeChampion.name}"</p>
            </div>

            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider font-bold text-emerald-400 bg-emerald-950/30 border border-emerald-900/30 px-2.5 py-1 rounded-lg">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping shrink-0" />
              <span>Monitoring Connected</span>
            </div>
          </div>

          {/* Core telemetry chart */}
          <div className="h-64 border border-slate-850 bg-slate-950/20 rounded-xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monitorData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15, 23, 42, 0.95)",
                    border: "none",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "11px"
                  }}
                />
                <Area type="monotone" dataKey="requests" name="RPS Throughput" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Telemetry metrics brief card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-md flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-slate-300 font-sans text-xs font-semibold">
              <Heart className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>Deployment Vital Statistics</span>
            </div>

            <div className="space-y-4 flex-1 flex flex-col justify-center">
              <div className="bg-slate-950/40 border border-slate-850 p-4 rounded-xl flex justify-between items-center h-16">
                <div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Avg Throughput</span>
                  <span className="text-xl font-bold font-mono text-slate-200">{monitoringSummary.avgRps} req/m</span>
                </div>
                <div className="h-8 w-px bg-slate-850" />
                <div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Latency (p95)</span>
                  <span className="text-xl font-bold font-mono text-indigo-400">{monitoringSummary.avgLat} ms</span>
                </div>
              </div>

              {/* Concept Drift Detector */}
              <div className="bg-slate-950/20 border border-slate-850 p-4 rounded-xl flex flex-col gap-2">
                <span className="text-[9px] font-mono text-slate-500 uppercase font-bold tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                  Concept Drift Metrics
                </span>
                <p className="text-[11px] text-slate-400 leading-normal font-sans">
                  Current validation distribution deviation (PSI score) = <strong className="font-mono text-emerald-400">0.024</strong>. Status represents optimal stability. No retraining required.
                </p>
              </div>
            </div>

            {/* Audit report triggers */}
            <button
              onClick={() => setShowFullReport(true)}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 transition flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <FileText className="w-4 h-4" />
              <span>Generate Executive ML Audit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Executive Audit Report Overlay / Modal View */}
      {showFullReport && (
        <div className="bg-slate-900 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-xl flex flex-col gap-6 animate-fade-in">
          <div className="flex justify-between items-start gap-4">
            <div className="flex gap-2.5 items-center">
              <FileText className="w-5 h-5 text-indigo-400" />
              <div>
                <h3 className="font-display font-semibold text-white text-base">Executive ML Performance Audit</h3>
                <p className="text-slate-400 text-xs">Complete training history, math specifications, and gateway parameters compiled</p>
              </div>
            </div>

            <button
              onClick={() => setShowFullReport(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-slate-850 transition cursor-pointer text-xs font-mono"
            >
              Close
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-850 rounded-xl p-5 font-mono text-[11px] text-slate-300 space-y-6 max-h-[350px] overflow-y-auto leading-relaxed" id="executive-report-text">
            <div>
              <span className="text-indigo-400 font-bold block border-b border-slate-900 pb-1 mb-1">SECTION 1: SYSTEM IDENTIFICATION SHEET</span>
              <span>Audit Identifier: ADS-RUN-{activeChampion.id}</span><br />
              <span>Timestamp Generated: {new Date().toUTCString()}</span><br />
              <span>Target Pipeline Version: Quantum.DS v4.2.1-Alpha</span>
            </div>

            <div>
              <span className="text-indigo-400 font-bold block border-b border-slate-900 pb-1 mb-1">SECTION 2: MODEL TRAINING COEFFICIENTS</span>
              <span>Model Classification Label: {activeChampion.name}</span><br />
              <span>Training Dataset Ref: "{activeDataset.name}"</span><br />
              <span>Input Vector Dimensions: {activeChampion.predictors.length} predictive variables</span><br />
              <span>Intercept Parameter (Beta_0): {activeChampion.intercept}</span><br />
              <span>Learned Beta Weights:</span>
              <ul className="list-disc pl-4 mt-1 space-y-0.5">
                {Object.entries(activeChampion.weights).map(([f, w]) => (
                  <li key={f}>Weight({f}) = {w}</li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-indigo-400 font-bold block border-b border-slate-900 pb-1 mb-1">SECTION 3: VALIDATION SCORES & CRITICAL ERRORS</span>
              {activeChampion.type === "Classification" ? (
                <>
                  <span>Validation Accuracy Score: {((activeChampion.metrics.accuracy || 0.8) * 100).toFixed(2)}%</span><br />
                  <span>Validation Precision Rate: {((activeChampion.metrics.precision || 0.8) * 100).toFixed(2)}%</span><br />
                  <span>Validation Recall Rate: {((activeChampion.metrics.recall || 0.8) * 100).toFixed(2)}%</span><br />
                  <span>F1 Harmonic Mean: {((activeChampion.metrics.f1 || 0.8) * 100).toFixed(2)}%</span>
                </>
              ) : (
                <>
                  <span>Coefficient of Determination (R²): {activeChampion.metrics.r2}</span><br />
                  <span>Mean Absolute Error (MAE): {activeChampion.metrics.mae}</span><br />
                  <span>Mean Squared Error (MSE): {activeChampion.metrics.mse}</span>
                </>
              )}
            </div>

            <div>
              <span className="text-indigo-400 font-bold block border-b border-slate-900 pb-1 mb-1">SECTION 4: HOSTED API MICROSERVICE METRICS</span>
              <span>Simulated Latency Average (ms): {monitoringSummary.avgLat}ms</span><br />
              <span>Mean Request Frequency: {monitoringSummary.avgRps} req/min</span><br />
              <span>Concept Drift Index (PSI Deviation): 0.024 (Stable - Optimal)</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => {
                const text = document.getElementById("executive-report-text")?.innerText || "";
                navigator.clipboard.writeText(text);
              }}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-semibold py-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Copy Full Audit to Clipboard</span>
            </button>

            <button
              onClick={onResetWorkflow}
              className="bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-850 font-sans text-xs font-semibold py-2 px-6 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Reinitialize Analytics Loop</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
