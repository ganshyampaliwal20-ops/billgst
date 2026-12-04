import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { LANGUAGE_PROMPT_MAP } from '@/lib/ai-i18n';

export const maxDuration = 30; // Max duration for Vercel

export async function POST(req: Request) {
    try {
        const session: any = await getServerSession(authOptions as any);
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: 'GEMINI_API_KEY missing' }, { status: 401 });
        }

        const body = await req.json();
        const { transcript, products, language } = body;

        if (!transcript) {
            return NextResponse.json({ error: 'No transcript provided' }, { status: 400 });
        }

        const targetLang = (language || 'en').toLowerCase();
        const targetLangLabel = LANGUAGE_PROMPT_MAP[targetLang] || 'English';

        const genAI = new GoogleGenerativeAI(apiKey);
        // Using 1.5-flash as it's faster and usually has better free tier limits
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `You are a smart billing assistant for an Indian retail shop/wholesaler.
The user said this via voice typing: "${transcript}"

Here is the current inventory of products (JSON format):
${JSON.stringify(products.map((p: any) => ({ id: p.id, name: p.name })), null, 2)}

User's selected app language: ${targetLangLabel} (code: "${targetLang}").

Your task:
1. Extract which products the user wants to add to the bill, and the quantity.
2. Match spoken words to the closest product name in the inventory even if spoken in Hindi, Hinglish, English, or regional wording (e.g. "do maggi" -> quantity 2 of Maggi).
3. If no quantity is specified, assume 1.
4. Generate a short, friendly 1-sentence "reply" STRICTLY in **${targetLangLabel}** confirming what was added (or if nothing matched, politely asking them to repeat). Even if the user spoke in Hindi/Hinglish, ALWAYS write "reply" strictly in ${targetLangLabel}!

You MUST return ONLY a valid JSON object (NO markdown formatting, NO backticks) matching:
{
  "items": [
    { "id": "matched_product_id", "quantity": 2 }
  ],
  "reply": "Short confirmation message strictly in ${targetLangLabel}"
}
If no product matches, return { "items": [], "reply": "..." }.
`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        
        const jsonStr = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
        
        try {
            const parsed = JSON.parse(jsonStr);
            if (Array.isArray(parsed)) {
                return NextResponse.json({ items: parsed, reply: '' });
            }
            return NextResponse.json({
                items: Array.isArray(parsed?.items) ? parsed.items : [],
                reply: typeof parsed?.reply === 'string' ? parsed.reply : '',
            });
        } catch (parseError) {
            console.error("Failed to parse Gemini output:", jsonStr);
            return NextResponse.json({ error: 'AI returned invalid data format' }, { status: 500 });
        }

    } catch (error: any) {
        console.error("Voice Billing API Error:", error);
        return NextResponse.json({ error: error.message || 'Voice API failed' }, { status: 500 });
    }
}
