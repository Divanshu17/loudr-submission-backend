const express = require("express");
const router = express.Router();
const Event = require("../models/eventModel");
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

router.get("/history", async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

router.post("/generate-event", async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        error: "Request body is missing. Use JSON format."
      });
    }

    const { query } = req.body;

    if (!query || query.trim() === "") {
      return res.status(400).json({
        error: "Query field is required."
      });
    }

    const prompt = `
You are an expert event planning assistant.

You MUST return ONLY valid JSON. No explanation, no text before or after.

STRICT FORMAT (DO NOT CHANGE KEYS):

{
  "venueName": "string",
  "location": "string",
  "estimatedCost": "string",
  "reason": "string",
  "highlights": ["point1", "point2", "point3"]
}

RULES:

- Return ONLY JSON (no markdown, no backticks, no explanation)
- highlights MUST be an array of 3 to 5 short bullet points
- Each highlight should describe activities, experiences, or features
- Keep highlights short (1 line each)
- Do NOT return paragraphs inside highlights
- Keep reason concise (2–3 lines max)
- Ensure JSON is valid and parsable

User Request:
${query}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    const text = completion.choices[0].message.content;

    let aiData;

    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      aiData = JSON.parse(jsonMatch[0]);

      // Force highlights if missing or empty
      if (!aiData.highlights || aiData.highlights.length === 0) {
        aiData.highlights = [
          "Comfortable accommodation for groups",
          "Great environment for social and team activities",
          "Well-suited for the given budget",
          "Offers a relaxing and enjoyable experience"
        ];
      }
    } catch {
      aiData = {
        venueName: "Seaside Resort",
        location: "Goa, India",
        estimatedCost: "$4000 - $5000",
        reason: "Ideal for beachside relaxation and group bonding.",
        highlights: [
          "Beach access and water activities",
          "Group-friendly accommodations",
          "Evening entertainment and dining",
          "Relaxed coastal atmosphere"
        ]
      };
    }

    const savedEvent = await Event.create({
      userInput: query,
      venueName: aiData.venueName,
      location: aiData.location,
      estimatedCost: aiData.estimatedCost,
      reason: aiData.reason,
      highlights: aiData.highlights  // ← this was missing
    });

    res.json(savedEvent);

  } catch (error) {
    console.error("Error details:", error.message);
    res.status(500).json({
      error: "AI generation failed",
      details: error.message
    });
  }
});

module.exports = router;