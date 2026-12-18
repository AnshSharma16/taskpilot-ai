
const { z } = require("zod");

const generateTaskBreakdown = async (title, description = "") => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured");
    }

    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
    });

    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

    const response = await ai.models.generateContent({
        model,
        contents: `
You are a productivity assistant.

Break the following task into 4-7 specific, practical,
sequential steps.

Task title: ${title}

Task description: ${description || "No description provided."}

Make every step relevant to this task.
Avoid generic steps such as "review the work".
Return only structured JSON.
        `,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    steps: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                step: { type: "INTEGER" },
                                title: { type: "STRING" },
                            },
                            required: ["step", "title"],
                        },
                    },
                },
                required: ["steps"],
            },
        },
    });

    const result = JSON.parse(response.text);

    if (!Array.isArray(result.steps) || result.steps.length === 0) {
        throw new Error("Gemini returned an invalid task breakdown");
    }

    return {
        title,
        description,
        steps: result.steps.map((item, index) => ({
            step: index + 1,
            title: item.title,
            completed: false,
        })),
        provider: "Google Gemini",
    };
};

module.exports = { generateTaskBreakdown };
