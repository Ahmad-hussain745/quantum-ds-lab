var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json({ limit: "50mb" }));
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please configure it in Settings > Secrets.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.post("/api/analyze", async (req, res) => {
  try {
    const { datasetSummary, columns, query, taskType } = req.body;
    if (!datasetSummary) {
      res.status(400).json({ error: "Missing datasetSummary parameter" });
      return;
    }
    const ai = getGeminiClient();
    let prompt = "";
    if (taskType === "general") {
      prompt = `You are an expert Chief Data Scientist. Analyze the following dataset summary information and provide:
1. A brief executive summary of what this dataset appears to represent.
2. 3 key actionable business or analytical insights from the columns and data stats.
3. Recommendations for 2 advanced machine learning formulations (e.g., Target variable, feature engineering ideas, which algorithms to try).
4. Potential data issues to watch out for (e.g., missing values, skewness, outliers, leakage).

Dataset Columns: ${JSON.stringify(columns)}
Dataset Metrics & Stats:
${datasetSummary}

Please format your response in professional, beautiful Markdown with clear headings. Do not include verbose introductory or concluding pleasantries. Go straight to the professional analysis.`;
    } else if (taskType === "query") {
      prompt = `You are an expert data scientist assistant. Answer the user's specific question or analyze the request about the dataset.
      
Dataset Columns: ${JSON.stringify(columns)}
Dataset Summary Context:
${datasetSummary}

User's Request: "${query}"

Provide a detailed, precise response in beautiful Markdown, including mathematical explanations or structured tables if applicable. If they ask for advice on modeling, explain the steps to implement it.`;
    } else if (taskType === "ml-recommend") {
      prompt = `You are a machine learning engineering specialist. Recommend a rigorous predictive modeling pipeline for this dataset based on this summary:

Dataset Columns: ${JSON.stringify(columns)}
Dataset Metrics & Stats:
${datasetSummary}

Provide:
1. Target Variable Selection: Recommendations on what targets would be interesting (classification or regression).
2. Feature Engineering: 3 concrete ideas for creating new features from existing columns (e.g., polynomial combinations, ratios, encoding, datetime splits).
3. Modeling Algorithms: Specific recommended models (e.g., LightGBM, Random Forest, XGBoost) and why.
4. Validation Strategy: What validation split/scheme (e.g., Stratified K-Fold, TimeSeriesSplit) is appropriate here and how to evaluate.

Format in clean, structured Markdown.`;
    } else {
      prompt = `Perform a general data science inspection of this dataset:
      Columns: ${JSON.stringify(columns)}
      Details: ${datasetSummary}`;
    }
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.2
      }
    });
    res.json({ result: response.text });
  } catch (error) {
    console.error("Gemini API call failed:", error);
    res.status(500).json({
      error: error.message || "Failed to generate AI analysis. Check your GEMINI_API_KEY secret."
    });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
