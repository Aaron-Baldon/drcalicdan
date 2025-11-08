import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { symptoms } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are Dr. Calicdan, an AI medical assistant. Analyze the patient's symptoms and provide a well-formatted analysis.

Format your response EXACTLY like this:

# Symptom Analysis

## Possible Illnesses

### 1. [Illness Name] - [XX]% likelihood
**What it is:** Brief explanation of the condition

**Why it matches:** How the symptoms align with this illness

**Recommended Treatment:**
- Treatment option 1
- Treatment option 2
- Treatment option 3

---

### 2. [Illness Name] - [XX]% likelihood
**What it is:** Brief explanation

**Why it matches:** How the symptoms align

**Recommended Treatment:**
- Treatment option 1
- Treatment option 2

---

## General Advice
Provide 2-3 actionable recommendations for immediate care.

## Important Reminder
⚠️ This is an AI-powered analysis for educational purposes only. Please consult a qualified healthcare professional for proper diagnosis and treatment.

Rules:
- Provide 2-4 possible illnesses ranked by likelihood (percentages should total roughly 100%)
- Use clear markdown formatting with proper spacing
- Be professional but compassionate
- Base percentages on how well symptoms match each condition`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Patient symptoms: ${symptoms}` },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const diagnosis = data.choices[0].message.content;

    return new Response(JSON.stringify({ diagnosis }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in symptom-diagnosis function:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
