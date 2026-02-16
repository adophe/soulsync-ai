
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { MoodLog, BeliefSystem, AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeMoodPatterns = async (logs: MoodLog[], belief: BeliefSystem): Promise<AIInsight> => {
  const logData = logs.map(l => ({
    date: new Date(l.timestamp).toLocaleDateString(),
    mood: l.mood,
    energy: l.energy,
    stress: l.stress,
    note: l.note
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these mood logs for a user with a ${belief} perspective: ${JSON.stringify(logData)}. Provide a JSON response.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "A warm, empathetic summary of recent emotional trends." },
          recommendations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "3 actionable insights for mental wellness." 
          },
          affirmation: { type: Type.STRING, description: "A personalized affirmation or verse based on their belief system." }
        },
        required: ["summary", "recommendations", "affirmation"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as AIInsight;
};

export const generateDailyInspiration = async (belief: BeliefSystem): Promise<string> => {
  const prompt = `Provide a single, powerful daily inspiration message (e.g., a Bible verse if Christian, a stoic quote if Stoic, etc.) for someone following ${belief}. Keep it under 50 words.`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt
  });
  return response.text || "You are capable of handling whatever this day brings.";
};

export const speakText = async (text: string, voiceName: string = 'Kore') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Read this warmly and professionally: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return;

    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const bytes = decodeBase64(base64Audio);
    const audioBuffer = await decodeAudioData(bytes, audioCtx, 24000, 1);
    
    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);
    source.start();
  } catch (err) {
    console.error("Speech error:", err);
  }
};

// Helper for Base64 decoding
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Helper for PCM Decoding
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
