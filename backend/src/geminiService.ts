// ============================================================
// THIS ⚡ THAT — Google Gemini AI Service Engine
// Intelligent Compatibility Analysis, Mind-Read Generation & Dynamic Insights
// ============================================================

import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';
import { RoundHistoryItem, FinalReport, Question } from './types';

const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.API_KEY || '';
const genAI = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

// Timeout helper to guarantee gameplay never hangs (>2.8s max)
function withTimeout<T>(promise: Promise<T>, ms = 5000): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Gemini request timed out after ${ms}ms`)), ms);
    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export function isGeminiEnabled(): boolean {
  return Boolean(API_KEY && API_KEY.length > 5);
}

function normalizeQuestionText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Enhanced Gemini Final Psychological & Compatibility Report
 */
export async function enhanceFinalReportWithGemini(
  baseReport: FinalReport,
  history: RoundHistoryItem[],
  hostName: string,
  guestName: string,
  aiTone: 'nice' | 'fun' | 'brutal' = 'fun',
  hostGender: 'male' | 'female' | 'other' = 'other',
  guestGender: 'male' | 'female' | 'other' = 'other'
): Promise<FinalReport> {
  if (!genAI || !isGeminiEnabled() || history.length === 0) {
    return {
      ...baseReport,
      player1Gender: hostGender,
      player2Gender: guestGender,
    };
  }

  try {
    const model = 'gemini-3.5-flash-lite';

    // Format choices history summary for prompt, specially noting DEEP_PSYCHOLOGY and PREDICTION rounds
    const roundsSummary = history
      .map((h, i) => {
        const pInfo = h.roundType === 'PREDICTION'
          ? ` [MindRead: ${hostName} guessed "${h.hostPrediction || 'none'}" (${h.hostPredictionResult || 'N/A'}), ${guestName} guessed "${h.guestPrediction || 'none'}" (${h.guestPredictionResult || 'N/A'})]`
          : h.roundType === 'DEEP_PSYCHOLOGY'
          ? ' [🧠 DEEP PSYCHOLOGY - REAL NATURE TEST]'
          : '';
        return `R${i + 1} (${h.roundType || 'NORMAL'} | ${h.category || 'General'}): "${h.question}" -> ${hostName} (${hostGender}): "${h.hostChoice || 'none'}", ${guestName} (${guestGender}): "${h.guestChoice || 'none'}" -> ${h.result}${pInfo}`;
      })
      .join('\n');

    const prompt = `You are the viral, witty AI psychologist and matchmaker for "THIS ⚡ THAT" (a fast-paced choice battle game in India).
Two players just finished playing:
- Player 1 (Host): "${hostName}" (${hostGender} gender / pronouns)
- Player 2 (Guest): "${guestName}" (${guestGender} gender / pronouns)
- Match Percentage: ${baseReport.matchPercentage}% (${baseReport.completedQuestions} questions answered)
- Tone: "${aiTone.toUpperCase()}" (nice = wholesome & uplifting, fun = playful & teasing, brutal = savage comedic roast)

Here are their exact choices and match results:
${roundsSummary}

Return ONLY a valid JSON object (no markdown fences, no extra text) with these exact keys:
{
  "headline": "A short, punchy 3-7 word viral headline in ALL CAPS with emojis (e.g. '⚡ CERTIFIED TELEPATHIC DUO' or '💀 LIVING IN PARALLEL UNIVERSES')",
  "overallVibe": "2-4 word aura / vibe name (e.g. 'Cosmic Telepathy', 'Chaotic Friendship', 'Pure Opposites')",
  "finalVerdict": "2-3 sentences witty psychological verdict analyzing their dynamic, tailored to the requested ${aiTone} tone and their respective genders.",
  "player1Insight": "1-2 sentences sharp profile of ${hostName}'s personality and taste based on their specific answers.",
  "player2Insight": "1-2 sentences sharp profile of ${guestName}'s personality and taste based on their specific answers.",
  "realNatureInsight": "2-3 sentences exposing their TRUE UNFILTERED REAL NATURE & moral compass based especially on the Deep Psychology / Situational choices they made.",
  "funniestDifference": "A funny 1-2 sentence commentary highlighting their funniest clash from the game choices.",
  "sharedTendencies": [
    "One sentence on something they surprisingly think alike about.",
    "Another sentence on their shared instincts."
  ],
  "conversationStarters": [
    "A spicy debate question based on a question they disagreed on.",
    "A fun hypothetical dilemma to test them further."
  ]
}`;

    const generatePromise = genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.8,
        responseMimeType: 'application/json',
      },
    });

    const result = await withTimeout(generatePromise, 2800);
    const text = result.text;
    if (!text) return baseReport;

    const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());

    return {
      ...baseReport,
      headline: parsed.headline || baseReport.headline,
      overallVibe: parsed.overallVibe || baseReport.overallVibe,
      finalVerdict: parsed.finalVerdict || baseReport.finalVerdict,
      player1Insight: parsed.player1Insight || baseReport.player1Insight,
      player2Insight: parsed.player2Insight || baseReport.player2Insight,
      player1Profile: parsed.player1Insight || baseReport.player1Profile,
      player2Profile: parsed.player2Insight || baseReport.player2Profile,
      player1Gender: hostGender,
      player2Gender: guestGender,
      realNatureInsight: parsed.realNatureInsight || baseReport.realNatureInsight,
      funniestDifference: parsed.funniestDifference || baseReport.funniestDifference,
      sharedTendencies: Array.isArray(parsed.sharedTendencies) && parsed.sharedTendencies.length > 0
        ? parsed.sharedTendencies
        : baseReport.sharedTendencies,
      conversationStarters: Array.isArray(parsed.conversationStarters) && parsed.conversationStarters.length > 0
        ? parsed.conversationStarters
        : baseReport.conversationStarters,
    };
  } catch (err: any) {
    console.warn('[GEMINI AI] Fallback to instant engine (Notice: ' + (err?.message || err) + ')');
    return baseReport;
  }
}

/**
 * Generate a fresh, general This or That question using Gemini AI.
 */
export async function generateGeminiQuestion(
  hostName = 'Player 1',
  guestName = 'Player 2',
  hostGender = 'other',
  guestGender = 'other',
  includeAdult = false,
  recentQuestions: string[] = []
): Promise<Partial<Question> | null> {
  if (!genAI || !isGeminiEnabled()) return null;

  try {
    const model = 'gemini-3.5-flash-lite';
    const avoidText = recentQuestions.length > 0
      ? `Never repeat or closely paraphrase these recent questions: ${recentQuestions.slice(-15).join(' | ')}`
      : 'Use a fresh scenario that is not generic.';
    const prompt = `Generate one ${includeAdult ? 'hot, wild, late-night, non-explicit' : 'funny, relatable'} Indian cultural "This or That" dilemma for two friends playing a live two-player game:
- Player 1: "${hostName}" (${hostGender})
- Player 2: "${guestName}" (${guestGender})
${avoidText}
The question must have exactly two short, equally compelling choices.
Do not use labels such as A or B.
Keep it safe for a general audience unless 18+ mode is enabled.
If 18+ mode is enabled, make it mature, flirtier, suggestive, and non-explicit.
Keep the scenario to one short line (60 characters or fewer) and each option to 2-7 words.

Return ONLY a valid JSON object:
{
  "scenario": "A short, vivid one-line situation (60 characters or fewer)",
  "optionA": "Short option 1 (2-7 words)",
  "optionB": "Short option 2 (2-7 words)",
  "category": "${includeAdult ? '18+ & After Dark' : 'A short, relevant category label'}"
}`;

    const generatePromise = genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.9,
        responseMimeType: 'application/json',
      },
    });

    const result = await withTimeout(generatePromise, 3000);
    const text = result.text;
    if (!text) return null;

    const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());
    if (parsed.optionA && parsed.optionB) {
      const scenario = String(parsed.scenario || '').toLowerCase();
      const optionA = String(parsed.optionA);
      const optionB = String(parsed.optionB);
      const recentSignatures = new Set(recentQuestions.map(normalizeQuestionText));
      const repeatsRecentQuestion =
        recentSignatures.has(normalizeQuestionText(optionA)) ||
        recentSignatures.has(normalizeQuestionText(optionB));
      const isTooLong =
        scenario.length > 60 ||
        /[\r\n]/.test(parsed.scenario || '') ||
        optionA.trim().split(/\s+/).length > 7 ||
        optionB.trim().split(/\s+/).length > 7;

      if (repeatsRecentQuestion || isTooLong) {
        console.warn('[GEMINI AI QUESTION] Rejected repeated or oversized question');
        return null;
      }

      return {
        scenario: parsed.scenario || undefined,
        optionA: parsed.optionA,
        optionB: parsed.optionB,
        category: includeAdult ? '18+ & After Dark' : parsed.category || 'Fresh Questions',
      };
    }
    return null;
  } catch (err: any) {
    console.warn('[GEMINI AI QUESTION] Fallback to local question:', err?.message || err);
    return null;
  }
}
