import { model } from './gemini';
import { supabase } from './supabase';

interface AnalysisResult {
    type: 'food' | 'sleep' | 'stress' | 'exercise' | 'migraine' | 'other';
    summary: string;
    details: Record<string, unknown>;
    triggers_identified?: string[];
}

export async function processMessage(userId: string, messageType: string, content: string | Buffer, mimeType?: string) {
    try {
        let analysis: AnalysisResult;

        if (messageType === 'text') {
            analysis = await analyzeText(content as string);
        } else if (messageType === 'image') {
            analysis = await analyzeImage(content as Buffer, mimeType || 'image/jpeg');
        } else {
            console.log('Unsupported message type:', messageType);
            return;
        }

        // Save to Supabase
        const { error } = await supabase.from('logs').insert({
            user_id: userId, // In a real app, we'd map phone number to user_id
            type: analysis.type,
            summary: analysis.summary,
            details: analysis.details,
            raw_content: messageType === 'text' ? content : '[Image]',
            created_at: new Date().toISOString(),
        });

        if (error) {
            console.error('Error saving to Supabase:', error);
        } else {
            console.log('Log saved successfully:', analysis.summary);
        }

        return analysis;

    } catch (error) {
        console.error('Error processing message:', error);
        throw error;
    }
}

async function analyzeText(text: string): Promise<AnalysisResult> {
    const prompt = `
    Analyze the following text from a user tracking their migraine triggers.
    Categorize it into: food, sleep, stress, exercise, migraine, or other.
    Extract key details (e.g., ingredients, hours slept, pain level).
    Return JSON format: { "type": "...", "summary": "...", "details": {...}, "triggers_identified": [...] }
    
    Text: "${text}"
  `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textResponse = response.text();

    // Clean up JSON markdown if present
    const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonString);
}

async function analyzeImage(imageBuffer: Buffer, mimeType: string): Promise<AnalysisResult> {
    const prompt = `
    Analyze this image. It is likely food or a relevant activity for migraine tracking.
    Identify ingredients, estimated nutritional value, or context.
    Return JSON format: { "type": "food", "summary": "...", "details": {...}, "triggers_identified": [...] }
  `;

    const result = await model.generateContent([
        prompt,
        {
            inlineData: {
                data: imageBuffer.toString('base64'),
                mimeType: mimeType
            }
        }
    ]);
    const response = await result.response;
    const textResponse = response.text();

    const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonString);
}
