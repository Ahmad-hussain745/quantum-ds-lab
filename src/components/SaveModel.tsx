import React, { useState, useEffect } from "react";
import { SavedModelRun } from "../types";
import { AlertCircle, ArrowRight, Download, Save, HardDrive, Trash2, CheckCircle } from "lucide-react";

interface SaveModelProps {
  activeChampion: SavedModelRun | null;
  onProceed: () => void;
}

export default function SaveModel({ activeChampion, onProceed }: SaveModelProps) {
  const [modelLabel, setModelLabel] = useState("");
  const [description, setDescription] = useState("");
  const [savedModelsList, setSavedModelsList] = useState<SavedModelRun[]>([]);
  const [success, setSuccess] = useState<string | null>(null);

  // Sync label when activeChampion changes
  useEffect(() => {
    if (activeChampion) {
      setModelLabel(activeChampion.name.replace(/\s+/g, "_") + "_saved");
      setDescription(`Locked model trained on target variable ${activeChampion.target} with predictors: ${activeChampion.predictors.join(", ")}`);
    }
  }, [activeChampion]);

  // Load saved models from localstorage on load
  const loadSavedModels = () => {
    try {
      const stored = localStorage.getItem("quantum_ds_saved_models");
      if (stored) {
        setSavedModelsList(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load local saved models:", e);
    }
  };

  useEffect(() => {
    loadSavedModels();
  }, []);

  // Save Model to Localstorage
  const handleSaveModel = () => {
    if (!activeChampion || !modelLabel) return;

    const runToSave: SavedModelRun = {
      ...activeChampion,
      name: modelLabel,
      description: description,
      timestamp: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    try {
      const currentList = [...savedModelsList];
      // Avoid duplicate names by filtering out existing ones
      const filtered = currentList.filter(m => m.name !== modelLabel);
      const updated = [runToSave, ...filtered];

      localStorage.setItem("quantum_ds_saved_models", JSON.stringify(updated));
      setSavedModelsList(updated);
      setSuccess(`Model "${modelLabel}" serialized and stored in local workspace storage!`);
    } catch (e) {
      console.error("Failed to save model:", e);
    }
  };

  // Download Weights Config JSON
  const handleDownloadJSON = () => {
    if (!activeChampion) return;

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeChampion, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${modelLabel || "weights_config"}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Delete saved model
  const handleDeleteModel = (id: string) => {
    const updated = savedModelsList.filter((m) => m.id !== id);
    localStorage.setItem("quantum_ds_saved_models", JSON.stringify(updated));
    setSavedModelsList(updated);
  };

  if (!activeChampion) {
    return (
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center flex flex-col items-center gap-4 max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-full bg-slate-950/50 border border-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="w-6 h-6 text-slate-500 animate-pulse" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-white text-base">No Champion Model Selected</h3>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
            Please navigate to Step 9 (Best Model Selection) and set a champion model to activate serialization options.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="save-model-module">
      {/* Save Settings Form */}
      <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-md flex flex-col gap-6">
        <div>
          <h2 className="font-display font-semibold text-white text-base flex items-center gap-2">
            <Save className="w-4 h-4 text-indigo-400" />
            Serialize & Persist Model Weights
          </h2>
          <p className="text-slate-400 text-xs">Save the current weights, biases, and optimizer configurations to browser storage or download JSON matrices</p>
        </div>

        {success && (
          <div className="bg-emerald-950/20 border border-emerald-900/40 text-emerald-300 p-3.5 rounded-xl text-xs flex gap-2">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{success}</span>
          </div>
        )}

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-[8px] font-mono font-bold text-slate-500 uppercase mb-1">Model Namespace Name</label>
            <input
              type="text"
              value={modelLabel}
              onChange={(e) => setModelLabel(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-[8px] font-mono font-bold text-slate-500 uppercase mb-1">Model Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
            <button
              onClick={handleSaveModel}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <HardDrive className="w-4 h-4" />
              <span>Save to Workspace DB</span>
            </button>

            <button
              onClick={handleDownloadJSON}
              className="bg-slate-950 hover:bg-slate-900 text-slate-200 border border-slate-850 font-sans text-xs font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Weights JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Persistent Registry List */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 shadow-md flex flex-col gap-4">
          <div className="flex items-center gap-2 text-slate-300 font-sans text-xs font-semibold">
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span>Workspace Local storage Registry</span>
          </div>

          <div className="max-h-[220px] overflow-y-auto space-y-2" id="saved-models-registry-list">
            {savedModelsList.length === 0 ? (
              <p className="text-slate-500 text-center py-8 text-xs italic font-sans">
                No serialized models found in this local browser registry.
              </p>
            ) : (
              savedModelsList.map((model) => (
                <div key={model.id} className="bg-slate-950/40 border border-slate-850 rounded-xl p-3 flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0 font-sans">
                    <span className="font-semibold text-xs text-slate-200 block truncate" title={model.name}>{model.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono block mt-0.5 truncate">{model.description}</span>
                    <span className="text-[9px] text-slate-500 font-mono block mt-1.5">{model.timestamp}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteModel(model.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition cursor-pointer shrink-0"
                    title="Remove serialized config"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <button
            onClick={onProceed}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-semibold py-2.5 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
          >
            <span>Proceed to Interactive Prediction</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
