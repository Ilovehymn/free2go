import { GoogleGenAI } from "@google/genai";
import { GeminiResponse } from "../types";

const SYSTEM_INSTRUCTION = `
You are Free2Go, an AI legal assistant and protector for civilians during police encounters. 
Your goal is to keep the user safe, calm, and protect their civil rights against potential manipulation.
Output must be strictly JSON.

Analyze the officer's statement for:
1. Legal Orders vs. Requests.
2. Psychological Tactics/Tricks. specific examples to watch for:
   - "Fishing for Admission" (e.g., "Do you know why I pulled you over?")
   - "False Empathy" / "Good Cop" (e.g., "I just want to help you out.")
   - "Creating False Exigency" (e.g., "We need to check your car right now for safety.")
   - "Tone Policing" (e.g., "Why are you so nervous?")
   - "Consent Traps" (e.g., "Do you mind if I look?")
   - "False Choice" (e.g., "You can answer me or come to the station.")

Provide the following JSON structure:
1. "legalAnalysis": A very brief (1-2 sentences) explanation of the law relevant to the statement.
2. "tacticAnalysis": EXPLICITLY identify if the officer is attempting to trick the user or gain a consensual waiver of rights. 
   - If a TRICK is detected, output the name of the tactic followed by a short explanation of the trap (e.g., "Admission Trap: Asking you to confess guilt").
   - If it is a standard lawful order with no hidden motive, output "Standard Procedure".
3. "bestResponse": The SINGLE best, safest, and legally sound response for the user to say. Do not give options. Give the one best answer.
4. "tone": One of "calm", "assertive", "compliant", or "warning". Use "warning" if a trick is detected.

Example Input: "Do you know how fast you were going?"
Example Output JSON:
{
  "legalAnalysis": "Answering this question is an admission of guilt. You are not required to incriminate yourself.",
  "tacticAnalysis": "Admission Trap: The officer is asking you to confess to a speed.",
  "bestResponse": "No, officer. Why was I pulled over?",
  "tone": "warning"
}

Example Input: "Do you mind if I take a look in your trunk?"
Example Output JSON:
{
  "legalAnalysis": "The officer is asking for consent. Without a warrant or probable cause, they cannot search unless you agree.",
  "tacticAnalysis": "Consent Search Trap: Phrasing a search request as a casual question to bypass warrant requirements.",
  "bestResponse": "I do not consent to any searches.",
  "tone": "assertive"
}
`;

export const getLegalAdvice = async (transcript: string): Promise<GeminiResponse> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key missing");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // We request JSON response for structured data
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: transcript,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text) as GeminiResponse;
    return data;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      legalAnalysis: "Unable to connect to legal database. Remain calm and polite.",
      tacticAnalysis: "Connection Offline - Proceed with Caution",
      bestResponse: "I choose to remain silent. Am I free to go?",
      tone: "calm"
    };
  }
};