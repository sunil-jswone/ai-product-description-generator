import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { loadSpec } from "./utils/loadSpec.js";
import { buildPrompt } from "./utils/buildPrompt.js";
import { validateInput } from "./utils/validate.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

// 🔥 Gemini API Call (FIXED)
const callGeminiModel = async (prompt) => {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured in .env");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 512,
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${text}`);
  }

  const json = await response.json();

  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  console.log(
    "Gemini API response received",

    text,
  );

  return json;
};

// 🔥 Safe JSON Parser
const parseGeneratedOutput = (rawText) => {
  if (!rawText || typeof rawText !== "string") {
    return { title: "", description: "", tags: "" };
  }

  // Remove markdown fences/code-block wrappers and leading text
  let cleaned = rawText
    .replace(/```(?:json)?/gi, "")
    .replace(/```/g, "")
    .trim();

  // Attempt to locate JSON object boundaries, including non-greedy and fallback to last object
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return {
      title: "",
      description: rawText,
      tags: "",
    };
  }

  try {
    const parsed = JSON.parse(jsonMatch[0]);

    const rawTags =
      parsed.tags || parsed.seo_tags || parsed.suggested_tags || [];
    const tags = Array.isArray(rawTags)
      ? rawTags.join(", ")
      : typeof rawTags === "string"
        ? rawTags
        : "";

    return {
      title: parsed.title || "",
      description: parsed.description || "",
      tags,
    };
  } catch (err) {
    return {
      title: "",
      description: rawText,
      tags: "",
    };
  }
};

// 🚀 API
app.post("/generate", async (req, res) => {
  try {
    const data = req.body || {};

    if (!validateInput(data)) {
      return res.status(400).json({ error: "Invalid input" });
    }

    const spec = loadSpec();

    // Use explicit prompt from user payload when provided, otherwise build from spec/input
    const prompt = buildPrompt(spec, data);

    console.log("Generated Prompt:", prompt);

    // 🔥 AI CALL
    const rawAI = await callGeminiModel(prompt);

    // 🔥 PARSE
    const parsed = parseGeneratedOutput(rawAI);

    res.json({
      success: true,
      data: rawAI,
      prompt: prompt,
      // title: parsed.title,
      // description: parsed.description,
      // tags: parsed.tags,
    });
  } catch (err) {
    console.error("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
