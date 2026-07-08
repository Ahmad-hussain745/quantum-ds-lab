import React, { useState, useEffect } from "react";
import { SavedModelRun } from "../types";
import { AlertCircle, ArrowRight, Check, Copy, Globe, Play, Server, RefreshCw } from "lucide-react";

interface DeploymentProps {
  activeChampion: SavedModelRun | null;
  onProceed: () => void;
}

export default function Deployment({ activeChampion, onProceed }: DeploymentProps) {
  const [deployed, setDeployed] = useState(true);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"curl" | "python" | "js">("curl");

  // API Testing Playground States
  const [jsonBody, setJsonBody] = useState("");
  const [apiResponse, setApiResponse] = useState("");
  const [callingAPI, setCallingAPI] = useState(false);

  const modelEndpoint = activeChampion 
    ? `https://api.quantum-ds.studio/v1/predict/${activeChampion.name.toLowerCase()}`
    : `https://api.quantum-ds.studio/v1/predict/model_v1`;

  // Sync JSON Request Body template based on active model predictors
  useEffect(() => {
    if (activeChampion) {
      const bodyObj: { [key: string]: number } = {};
      activeChampion.predictors.forEach((feat) => {
        bodyObj[feat] = 25.0; // dummy default value
      });
      setJsonBody(JSON.stringify({ features: bodyObj }, null, 2));
      setApiResponse("");
    }
  }, [activeChampion]);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const handleSendRequest = () => {
    if (!deployed) {
      setApiResponse(JSON.stringify({ error: "Gateway Exception: Selected deployment endpoint is OFFLINE." }, null, 2));
      return;
    }

    setCallingAPI(true);
    setApiResponse("");

    setTimeout(() => {
      try {
        const parsed = JSON.parse(jsonBody);
        const featObj = parsed.features || {};

        let linearCombo = activeChampion?.intercept || 0;
        activeChampion?.predictors.forEach((feat) => {
          const w = activeChampion.weights[feat] || 0;
          const v = featObj[feat] || 0;
          linearCombo += w * v;
        });

        let outputVal = 0;
        let p: number | null = null;

        if (activeChampion?.type === "Classification") {
          p = 1 / (1 + Math.exp(-linearCombo));
          outputVal = p >= 0.5 ? 1 : 0;
        } else {
          outputVal = parseFloat(linearCombo.toFixed(4));
        }

        const successResponse = {
          status: "SUCCESS",
          timestamp: new Date().toISOString(),
          latency_ms: Math.floor(Math.random() * 15) + 8,
          model_ref: activeChampion?.name,
          predictions: {
            score: outputVal,
            probability: p !== null ? parseFloat(p.toFixed(4)) : undefined,
            label: p !== null ? (p >= 0.5 ? "POSITIVE_CLASS_1" : "NEGATIVE_CLASS_0") : "CONTINUOUS_VALUE"
          }
        };

        setApiResponse(JSON.stringify(successResponse, null, 2));
      } catch (err: any) {
        setApiResponse(JSON.stringify({ status: "MALFORMED_REQUEST", error: err.message }, null, 2));
      }
      setCallingAPI(false);
    }, 800);
  };

  if (!activeChampion) {
    return (
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center flex flex-col items-center gap-4 max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-full bg-slate-950/50 border border-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="w-6 h-6 text-slate-500 animate-pulse" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-white text-base">API Gateways Locked</h3>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
            Please navigate to Step 9 (Best Model Selection) and select a champion model to activate server deployment gateways.
          </p>
        </div>
      </div>
    );
  }

  // Define Code blocks
  const curlCode = `curl -X POST "${modelEndpoint}" \\
  -H "Content-Type: application/json" \\
  -d '${jsonBody}'`;

  const pythonCode = `import requests

url = "${modelEndpoint}"
payload = ${JSON.stringify(activeChampion.predictors.reduce((acc: any, f) => { acc[f] = 25.0; return acc; }, {}), null, 4)}

response = requests.post(url, json={"features": payload})
print(response.json())`;

  const jsCode = `const url = "${modelEndpoint}";
const payload = {
  features: ${JSON.stringify(activeChampion.predictors.reduce((acc: any, f) => { acc[f] = 25.0; return acc; }, {}), null, 4)}
};

fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
})
.then(res => res.json())
.then(data => console.log(data));`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="deployment-module">
      {/* Settings & Code snippets */}
      <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-md flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-semibold text-white text-base flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              API Deployment Gateway
            </h2>
            <p className="text-slate-400 text-xs">Expose champion model weights through an asynchronous RESTful microservice</p>
          </div>

          <div className="flex items-center gap-3 shrink-0" id="deployment-toggle-wrapper">
            <span className={`text-[10px] font-mono font-bold uppercase ${deployed ? "text-emerald-400" : "text-rose-400"}`}>
              {deployed ? "● GATEWAY LIVE" : "● OFFLINE"}
            </span>
            <button
              onClick={() => setDeployed(!deployed)}
              className={`w-10 h-5 rounded-full p-0.5 transition duration-200 focus:outline-none cursor-pointer ${
                deployed ? "bg-emerald-500" : "bg-slate-850 border border-slate-800"
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition duration-200 transform ${
                deployed ? "translate-x-5" : "translate-x-0"
              }`} />
            </button>
          </div>
        </div>

        {/* Copyable code console */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center bg-slate-950/50 p-1 rounded-xl border border-slate-850" id="deployment-code-tabs">
            <div className="flex gap-1">
              {(["curl", "python", "js"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer uppercase ${
                    activeTab === t ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => handleCopy(activeTab === "curl" ? curlCode : activeTab === "python" ? pythonCode : jsCode, 1)}
              className="p-1 px-2.5 rounded bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-white transition text-[10px] font-mono flex items-center gap-1 cursor-pointer"
            >
              {copiedIndex === 1 ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedIndex === 1 ? "Copied!" : "Copy code"}</span>
            </button>
          </div>

          <pre className="bg-slate-950 border border-slate-850 rounded-xl p-4 font-mono text-[10px] text-indigo-300 overflow-x-auto leading-relaxed max-h-52">
            <code>
              {activeTab === "curl" ? curlCode : activeTab === "python" ? pythonCode : jsCode}
            </code>
          </pre>
        </div>
      </div>

      {/* Gateway Playground Sandbox */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 shadow-md flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-slate-300 font-sans text-xs font-semibold">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>Gateway Request Sandbox</span>
          </div>

          <div className="grid grid-cols-1 gap-3 flex-1">
            <div>
              <label className="block text-[8px] font-mono font-bold text-slate-500 uppercase mb-1">Request JSON Payload</label>
              <textarea
                value={jsonBody}
                onChange={(e) => setJsonBody(e.target.value)}
                rows={5}
                className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 font-mono text-[10px] text-indigo-400 focus:outline-none focus:border-indigo-500 leading-normal"
              />
            </div>

            <button
              onClick={handleSendRequest}
              disabled={callingAPI}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-sans text-xs font-semibold py-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {callingAPI ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-white" />}
              <span>Send Post Request</span>
            </button>

            <div>
              <label className="block text-[8px] font-mono font-bold text-slate-500 uppercase mb-1">HTTP Response Payload</label>
              <pre className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 font-mono text-[9px] text-emerald-400 leading-normal max-h-44 overflow-y-auto">
                <code>{apiResponse || "// Send request to receive HTTP JSON state"}</code>
              </pre>
            </div>
          </div>

          <button
            onClick={onProceed}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-semibold py-2.5 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
          >
            <span>Proceed to Reports & Monitoring</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
